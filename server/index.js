const express = require('express'), crypto = require('crypto'), jwt = require('jsonwebtoken'), bcrypt = require('bcryptjs');
const Redis = require('ioredis'), Razorpay = require('razorpay');
const { pool, q } = require('./db');
const env = process.env;
for (const k of ['DATABASE_URL', 'REDIS_URL', 'JWT_SECRET', 'RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET']) if (!env[k]) throw new Error('Missing ' + k);
const redis = new Redis(env.REDIS_URL); // temporary data only: cache and rate limits
const rzp = new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET });
const app = express();
const fail = (res, msg, code = 400) => res.status(code).json({ error: msg });
const signed = (data, secret, sig) => {
  const a = Buffer.from(crypto.createHmac('sha256', secret).update(data).digest('hex')), b = Buffer.from(String(sig || ''));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

// Marks an order paid exactly once (called by both verify and webhook)
async function markPaid(rzpOrder, payment) {
  const c = await pool.connect();
  try {
    await c.query('begin');
    const { rows } = await c.query(`update orders set status='paid',rzp_payment=$2 where rzp_order=$1 and status='created' returning items`, [rzpOrder, payment]);
    for (const i of rows[0]?.items || []) await c.query('update products set stock=greatest(stock-$2,0) where id=$1', [i.id, i.quantity]);
    await c.query('commit');
    if (rows[0]) await redis.del('products');
  } catch (e) { await c.query('rollback'); throw e; } finally { c.release(); }
}

app.post('/api/webhooks/razorpay', express.raw({ type: '*/*' }), async (req, res) => {
  if (!env.RAZORPAY_WEBHOOK_SECRET || !signed(req.body, env.RAZORPAY_WEBHOOK_SECRET, req.get('x-razorpay-signature'))) return fail(res, 'Bad signature');
  const e = JSON.parse(req.body);
  if (e.event === 'payment.captured') await markPaid(e.payload.payment.entity.order_id, e.payload.payment.entity.id);
  res.json({ ok: true });
});
app.use(express.json());

const auth = (role) => (req, res, next) => {
  try { req.user = jwt.verify((req.get('authorization') || '').slice(7), env.JWT_SECRET); } catch { return fail(res, 'Please sign in', 401); }
  if (role && req.user.role !== role) return fail(res, 'Admin only', 403);
  next();
};

app.post('/api/auth/:mode', async (req, res) => {
  const key = 'rate:' + req.ip, n = await redis.incr(key);
  if (n === 1) await redis.expire(key, 600);
  if (n > 20) return fail(res, 'Too many attempts. Try again later.', 429);
  const { name, password } = req.body, email = String(req.body.email || '').toLowerCase().trim();
  if (!email.includes('@') || String(password || '').length < 8) return fail(res, 'Enter a valid email and a password of 8+ characters');
  let u;
  if (req.params.mode === 'register') {
    [u] = await q('insert into users(name,email,hash) values($1,$2,$3) on conflict(email) do nothing returning *', [name || email, email, await bcrypt.hash(password, 10)]);
    if (!u) return fail(res, 'Email already registered');
  } else {
    [u] = await q('select * from users where email=$1', [email]);
    if (!u || !(await bcrypt.compare(password, u.hash))) return fail(res, 'Wrong email or password', 401);
  }
  res.json({ token: jwt.sign({ id: u.id, role: u.role }, env.JWT_SECRET, { expiresIn: '1d' }), name: u.name, role: u.role });
});

app.get('/api/products', async (req, res) => {
  let data = await redis.get('products');
  if (!data) { data = JSON.stringify(await q('select * from products order by name')); await redis.set('products', data, 'EX', 60); }
  res.type('json').send(data);
});

app.post('/api/orders', auth(), async (req, res) => {
  const { items, address, code } = req.body;
  if (!Array.isArray(items) || !items.length || String(address || '').trim().length < 10) return fail(res, 'Add items and a full address');
  const lines = []; let sum = 0;
  for (const i of items) {
    const [p] = await q('select * from products where id=$1', [i.id]);
    if (!p || !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > p.stock || lines.some((l) => l.id === p.id)) return fail(res, 'An item is unavailable');
    lines.push({ id: p.id, name: p.name, quantity: i.quantity, price: p.price }); sum += p.price * i.quantity;
  }
  let discount = 0, offer = null;
  if (code) {
    const [o] = await q('select * from offers where code=$1 and active and (expires is null or expires>=current_date)', [code.toUpperCase()]);
    if (!o) return fail(res, 'Offer code is not valid');
    offer = o.code; discount = Math.round(sum * o.percent / 100);
  }
  const order = await rzp.orders.create({ amount: sum - discount, currency: 'INR' });
  await q('insert into orders(user_id,items,address,offer,discount,total,rzp_order) values($1,$2,$3,$4,$5,$6,$7)', [req.user.id, JSON.stringify(lines), address, offer, discount, sum - discount, order.id]);
  res.json({ key: env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount });
});

app.post('/api/payments/verify', auth(), async (req, res) => {
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: s } = req.body;
  if (!signed(`${o}|${p}`, env.RAZORPAY_KEY_SECRET, s)) return fail(res, 'Payment verification failed');
  await markPaid(o, p);
  res.json({ ok: true });
});

app.get('/api/orders', auth(), async (req, res) => res.json(await q(`select * from orders where user_id=$1 and status<>'created' order by id desc`, [req.user.id])));

app.use('/api/admin', auth('admin'));
app.get('/api/admin/data', async (req, res) => {
  const year = Number(req.query.year) || new Date().getFullYear();
  const paid = `from orders where status<>'created'`, local = `created_at at time zone 'Asia/Kolkata'`;
  const sums = `count(*)::int orders,coalesce(sum(total),0)::int revenue,coalesce(sum(refunded),0)::int refunds`;
  const [totals] = await q(`select ${sums} ${paid} and extract(year from ${local})=$1`, [year]);
  res.json({
    totals,
    monthly: await q(`select extract(month from ${local})::int m,${sums} ${paid} and extract(year from ${local})=$1 group by 1`, [year]),
    yearly: await q(`select extract(year from ${local})::int y,${sums} ${paid} group by 1 order by 1`),
    orders: await q(`select * ${paid} order by created_at desc limit 100`),
    products: await q('select * from products order by name'),
    offers: await q('select * from offers order by code'),
  });
});
app.put('/api/admin/products/:id', async (req, res) => {
  const { price, stock } = req.body;
  if (!Number.isInteger(price) || price < 100 || !Number.isInteger(stock) || stock < 0) return fail(res, 'Invalid price or stock');
  await q('update products set price=$2,stock=$3 where id=$1', [req.params.id, price, stock]);
  await redis.del('products');
  res.json({ ok: true });
});
app.post('/api/admin/offers', async (req, res) => {
  const { code, percent, expires, active = true } = req.body;
  if (!/^[A-Z0-9]{3,20}$/.test(code) || !Number.isInteger(percent) || percent < 1 || percent > 90) return fail(res, 'Code: 3-20 letters/digits. Percent: 1-90');
  await q('insert into offers values($1,$2,$3,$4) on conflict(code) do update set percent=$2,active=$3,expires=$4', [code, percent, active, expires || null]);
  res.json({ ok: true });
});
app.post('/api/admin/orders/:id/refund', async (req, res) => {
  const amount = req.body.amount, c = await pool.connect();
  try {
    await c.query('begin'); // row lock stops double refunds
    const o = (await c.query('select * from orders where id=$1 for update', [req.params.id])).rows[0];
    if (!o?.rzp_payment || !Number.isInteger(amount) || amount < 100 || amount > o.total - o.refunded) { await c.query('rollback'); return fail(res, 'This amount cannot be refunded'); }
    await rzp.payments.refund(o.rzp_payment, { amount });
    await c.query('update orders set refunded=refunded+$2,status=$3 where id=$1', [o.id, amount, o.refunded + amount === o.total ? 'refunded' : 'part-refunded']);
    await c.query('commit');
    res.json({ ok: true });
  } catch (e) { await c.query('rollback'); throw e; } finally { c.release(); }
});

app.use((err, req, res, next) => { console.error(err); fail(res, 'Something went wrong', 500); });
app.listen(env.PORT || 4000, () => console.log('API on ' + (env.PORT || 4000)));

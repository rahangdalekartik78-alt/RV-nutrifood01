const fs = require('fs'), bcrypt = require('bcryptjs');
const { pool, q } = require('./db');
(async () => {
  await q(fs.readFileSync(__dirname + '/schema.sql', 'utf8'));
  // prices in paise; these are placeholders, change them in Admin
  await q(`insert into products values('rv-nutrifood-01','Skin Radiance Collagen',99900,100),('rv-creatine-monohydrate','Creatine Monohydrate',79900,100) on conflict do nothing`);
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  await q(`insert into users(name,email,hash,role) values('Admin',$1,$2,'admin') on conflict(email) do nothing`, [ADMIN_EMAIL.toLowerCase(), await bcrypt.hash(ADMIN_PASSWORD, 10)]);
  if (process.argv.includes('--demo')) {
    await q('delete from orders where demo');
    await q(`insert into orders(items,address,total,status,demo,created_at)
      select '[{"name":"Skin Radiance Collagen","quantity":1,"price":99900}]','Demo',99900,'paid',true,now()-(g*interval '6 days') from generate_series(1,110) g`);
  }
  await pool.end();
  console.log('Database ready');
})();

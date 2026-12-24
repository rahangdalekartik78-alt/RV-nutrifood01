import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, inr, session, ui } from './api';

const loadRazorpay = () => new Promise((ok, no) => {
  if (window.Razorpay) return ok();
  const s = document.createElement('script');
  s.src = 'https://checkout.razorpay.com/v1/checkout.js';
  s.onload = ok; s.onerror = () => no(new Error('Could not load Razorpay'));
  document.body.appendChild(s);
});

export default function Checkout({ onPaymentSuccess }) {
  const [cart] = useState(() => {
    try {
      const value = JSON.parse(localStorage.getItem('rv_cart') || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  });
  const [products, setProducts] = useState([]);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    api('/products')
      .then(setProducts)
      .catch((e) => setMsg(e.message))
      .finally(() => setProductsLoaded(true));
  }, []);
  const lines = cart.flatMap((i) => { const p = products.find((x) => x.id === i.id); return p ? [{ ...p, quantity: i.quantity }] : []; });
  const unavailableCount = productsLoaded
    ? cart.filter((item) => !products.some((product) => product.id === item.id)).length
    : 0;

  async function pay(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    setBusy(true); setMsg('');
    try {
      await loadRazorpay();
      const o = await api('/orders', { items: lines.map(({ id, quantity }) => ({ id, quantity })), address: f.address, code: f.code });
      new window.Razorpay({
        key: o.key, order_id: o.orderId, amount: o.amount, currency: 'INR', name: 'RV Nutrifoods',
        modal: { ondismiss: () => setBusy(false) },
        handler: async (r) => {
          try {
            await api('/payments/verify', r);
            onPaymentSuccess();
            navigate('/account/orders');
          } catch (err) {
            setMsg(err.message + '. Do not pay again; check your orders.');
          }
        },
      }).open();
    } catch (err) { setMsg(err.message); setBusy(false); }
  }

  return (
    <div className={ui.page}><div className="mx-auto max-w-lg space-y-4">
      <Link to="/shop">← Shop</Link>
      <h1 className="font-display text-3xl">Checkout</h1>
      {!cart.length && <p>Your cart is empty. <Link className="underline" to="/shop">Browse products</Link></p>}
      {unavailableCount > 0 && <p role="alert" className="text-red-700">{unavailableCount} cart item(s) are not available in the product service. Remove them from your cart before checkout.</p>}
      {lines.map((l) => <div key={l.id} className={ui.card + ' flex justify-between gap-3'}><span>{l.name} × {l.quantity}</span><b>{inr(l.price * l.quantity)}</b></div>)}
      <p>Subtotal: <b>{inr(lines.reduce((s, l) => s + l.price * l.quantity, 0))}</b> (offer is applied on payment)</p>
      {!session() ? <Link className={ui.btn} to="/login">Sign in to pay</Link> : (
        <form onSubmit={pay} className="space-y-3">
          <textarea className={ui.input} name="address" placeholder="Full delivery address with PIN and phone" minLength={10} required />
          <input className={ui.input} name="code" placeholder="Offer code (optional)" />
          <button className={ui.btn} disabled={busy || !lines.length || unavailableCount > 0}>Pay with Razorpay</button>
        </form>
      )}
      <p role="alert" className="text-red-700">{msg}</p>
    </div></div>
  );
}

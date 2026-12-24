import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, inr, session, ui } from './api';

export default function Account({ initialMode = 'login', ordersOnly = false, orderId }) {
  const user = session();
  const [mode, setMode] = useState(initialMode);
  const [msg, setMsg] = useState('');
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  useEffect(() => setMode(initialMode), [initialMode]);
  useEffect(() => {
    if (user) api('/orders').then(setOrders).catch((e) => setMsg(e.message));
  }, [user?.token]);
  async function submit(e) {
    e.preventDefault();
    try {
      const nextSession = await api('/auth/' + mode, Object.fromEntries(new FormData(e.target)));
      localStorage.setItem('rv_session', JSON.stringify(nextSession));
      window.dispatchEvent(new Event('rv-session-change'));
      navigate('/account', { replace: true });
    } catch (err) { setMsg(err.message); }
  }
  const activeOrder = orderId ? orders.find((order) => String(order.id) === String(orderId)) : null;
  return (
    <div className={ui.page}><div className="mx-auto max-w-lg space-y-4">
      <Link to="/shop">← Shop</Link>
      {user ? (<>
        <h1 className="font-display text-3xl">Hello, {user.name}</h1>
        <nav className="flex flex-wrap gap-4 text-sm">
          <Link className="underline" to="/account">My Account</Link>
          <Link className="underline" to="/account/orders">Order History</Link>
          <Link className="underline" to="/account/profile">My Profile</Link>
          <Link className="underline" to="/account/addresses">Saved Addresses</Link>
        </nav>
        {user.role === 'admin' && <Link className="block underline" to="/admin">Open admin dashboard</Link>}
        {ordersOnly && orderId ? (
          activeOrder ? (
            <div className={ui.card}>
              <h2 className="font-display text-2xl">Order #{activeOrder.id}</h2>
              <p className="mt-2">{inr(activeOrder.total)} · {activeOrder.status}</p>
              <p className="mt-2 text-sm">{activeOrder.items.map((item) => `${item.name} × ${item.quantity}`).join(', ')}</p>
              <p className="mt-2 whitespace-pre-line text-sm text-[#292D28]/70">{activeOrder.address}</p>
              <Link to={`/account/orders/${activeOrder.id}/track`} className="mt-3 inline-block text-sm underline">Track this order</Link>
            </div>
          ) : <p>{orders.length ? 'Order not found.' : 'No completed orders yet.'}</p>
        ) : ordersOnly ? orders.map((o) => (
          <Link key={o.id} to={`/account/orders/${o.id}`} className={`${ui.card} block`}>
            <b>Order #{o.id}</b> · {inr(o.total)} · {o.status}
            <p className="text-sm">{o.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}</p>
          </Link>
        )) : orders.slice(0, 3).map((o) => (
          <div key={o.id} className={ui.card}>
            <Link to={`/account/orders/${o.id}`} className="underline"><b>Order #{o.id}</b></Link> · {inr(o.total)} · {o.status}
            <p className="text-sm">{o.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}</p>
          </div>
        ))}
        {!orders.length && !ordersOnly && <p>No orders yet.</p>}
        <button className={ui.btn} onClick={() => {
          localStorage.removeItem('rv_session');
          window.dispatchEvent(new Event('rv-session-change'));
          navigate('/login', { replace: true });
        }}>Sign out</button>
      </>) : (
        <form onSubmit={submit} className={ui.card + ' space-y-3'}>
          <h1 className="font-display text-2xl">{mode === 'login' ? 'Sign in' : 'Create account'}</h1>
          {mode === 'register' && <input className={ui.input} name="name" placeholder="Name" required />}
          <input className={ui.input} name="email" type="email" placeholder="Email" required />
          <input className={ui.input} name="password" type="password" placeholder="Password (8+ characters)" minLength={8} required />
          <button className={ui.btn}>Continue</button>
          {mode === 'login' && <Link to="/forgot-password" className="ml-3 text-sm underline">Forgot password?</Link>}
          <button type="button" className="ml-3 text-sm underline" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'New here? Register' : 'I have an account'}
          </button>
        </form>
      )}
      <p role="alert" className="text-red-700">{msg}</p>
    </div></div>
  );
}

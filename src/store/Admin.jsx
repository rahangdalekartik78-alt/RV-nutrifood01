import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, inr, session, ui } from './api';

const TABS = ['Reports', 'Orders & refunds', 'Products', 'Offers'];
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

export default function Admin() {
  const [tab, setTab] = useState(TABS[0]);
  const [year, setYear] = useState(new Date().getFullYear());
  const [d, setD] = useState(null);
  const [msg, setMsg] = useState('');
  const load = () => api('/admin/data?year=' + year).then(setD).catch((e) => setMsg(e.message));
  useEffect(() => { if (session()?.role === 'admin') load(); }, [year]);
  const run = async (p) => { try { setMsg(''); await p(); await load(); } catch (e) { setMsg(e.message); } };
  if (session()?.role !== 'admin') return <div className={ui.page}><Link className="underline" to="/login">Sign in as admin</Link></div>;
  if (!d) return <div className={ui.page}>{msg || 'Loading…'}</div>;

  const max = Math.max(1, ...d.monthly.map((m) => m.revenue));
  const download = () => {
    const rows = [['Order', 'Date', 'Total', 'Refunded', 'Status'], ...d.orders.map((o) => [o.id, o.created_at.slice(0, 10), o.total / 100, o.refunded / 100, o.status])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' }));
    a.download = 'orders.csv'; a.click();
  };
  const submit = (fn) => (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); run(() => fn(f)); };

  return (
    <div className={ui.page}><div className="mx-auto max-w-5xl space-y-4">
      <div className="flex justify-between"><h1 className="font-display text-3xl">Admin dashboard</h1><Link to="/shop">Shop →</Link></div>
      <nav className="flex gap-2 overflow-x-auto">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={t === tab ? ui.btn + ' shrink-0' : 'shrink-0 px-4 text-sm'}>{t}</button>)}</nav>
      <p role="alert" className="text-red-700">{msg}</p>

      {tab === 'Reports' && <>
        <div className="flex gap-3">
          <select className={ui.input + ' max-w-32'} value={year} onChange={(e) => setYear(+e.target.value)}>
            {[0, 1, 2].map((n) => <option key={n}>{new Date().getFullYear() - n}</option>)}
          </select>
          <button className={ui.btn} onClick={download}>Export CSV (latest 100)</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[['Revenue', inr(d.totals.revenue)], ['Refunds', inr(d.totals.refunds)], ['Net', inr(d.totals.revenue - d.totals.refunds)], ['Orders', d.totals.orders]].map(([k, v]) =>
            <div key={k} className={ui.card}><p className="text-xs uppercase">{k}</p><p className="text-xl sm:text-2xl">{v}</p></div>)}
        </div>
        <div className={ui.card}><h2>Monthly revenue {year}</h2>
          <div className="mt-3 flex h-48 items-end gap-1">{MONTHS.map((name, i) => {
            const v = d.monthly.find((m) => m.m === i + 1)?.revenue || 0;
            return <div key={name} title={inr(v)} className="flex h-full flex-1 flex-col justify-end text-center text-[10px]"><div className="rounded-t bg-[#C29642]" style={{ height: `${v / max * 90}%` }} />{name}</div>;
          })}</div>
        </div>
        <div className={ui.card}><h2>Yearly sales</h2>{d.yearly.map((y) => <p key={y.y}>{y.y}: {y.orders} orders · {inr(y.revenue)} · refunds {inr(y.refunds)}</p>)}</div>
      </>}

      {tab === 'Orders & refunds' && d.orders.map((o) => (
        <div key={o.id} className={ui.card + ' flex flex-wrap items-center justify-between gap-2 text-sm'}>
          <span>#{o.id} · {o.created_at.slice(0, 10)} · {inr(o.total)} · {o.status}{o.demo && ' (demo)'}<br />{o.address}</span>
          {o.rzp_payment && o.refunded < o.total && <button className={ui.btn} onClick={() => {
            const v = prompt('Refund amount in ₹', (o.total - o.refunded) / 100);
            if (v) run(() => api(`/admin/orders/${o.id}/refund`, { amount: Math.round(v * 100) }));
          }}>Refund</button>}
        </div>
      ))}

      {tab === 'Products' && d.products.map((p) => (
        <form key={p.id} className={ui.card + ' grid gap-2 sm:grid-cols-4 items-end'} onSubmit={submit((f) => api('/admin/products/' + p.id, { price: Math.round(f.price * 100), stock: +f.stock }, 'PUT'))}>
          <b>{p.name}</b>
          <label>Price ₹<input className={ui.input} name="price" type="number" step="0.01" min="1" defaultValue={p.price / 100} /></label>
          <label>Stock<input className={ui.input} name="stock" type="number" min="0" defaultValue={p.stock} /></label>
          <button className={ui.btn}>Save</button>
        </form>
      ))}

      {tab === 'Offers' && <>
        <form className={ui.card + ' grid gap-2 sm:grid-cols-4'} onSubmit={submit((f) => api('/admin/offers', { code: f.code.toUpperCase(), percent: +f.percent, expires: f.expires }))}>
          <input className={ui.input} name="code" placeholder="Code" required />
          <input className={ui.input} name="percent" type="number" min="1" max="90" placeholder="% off" required />
          <input className={ui.input} name="expires" type="date" />
          <button className={ui.btn}>Save offer</button>
        </form>
        {d.offers.map((o) => <div key={o.code} className={ui.card + ' flex justify-between'}>
          <span>{o.code} · {o.percent}% · {o.active ? 'active' : 'off'}</span>
          <button className="underline" onClick={() => run(() => api('/admin/offers', { code: o.code, percent: o.percent, active: !o.active, expires: o.expires?.slice(0, 10) }))}>Turn {o.active ? 'off' : 'on'}</button>
        </div>)}
      </>}
    </div></div>
  );
}

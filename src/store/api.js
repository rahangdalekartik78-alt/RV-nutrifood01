export const session = () => {
  try {
    return JSON.parse(localStorage.getItem('rv_session') || 'null');
  } catch {
    return null;
  }
};
export const inr = (paise) => '₹' + (paise / 100).toLocaleString('en-IN');
export async function api(path, body, method = body ? 'POST' : 'GET') {
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (session()?.token || '') },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && session()) {
    localStorage.removeItem('rv_session');
    window.dispatchEvent(new Event('rv-session-change'));
  }
  if (!res.ok) throw new Error(data.error || 'Server is not reachable');
  return data;
}
export const ui = {
  page: 'min-h-screen bg-[#F7F6F0] text-[#292D28] px-4 py-6 sm:px-8',
  card: 'rounded-2xl bg-white border border-[#123D27]/10 p-4 sm:p-5',
  input: 'w-full rounded-lg border border-[#123D27]/20 bg-white px-3 py-2 text-sm',
  btn: 'rounded-full bg-[#123D27] text-white px-5 py-2.5 text-sm disabled:opacity-50 cursor-pointer',
};

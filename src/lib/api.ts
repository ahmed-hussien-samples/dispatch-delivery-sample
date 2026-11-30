import { handle } from '../backend-entry';
let token = localStorage.getItem('dispatch.token') || '';
export const setToken = (t: string) => { token = t; t ? localStorage.setItem('dispatch.token', t) : localStorage.removeItem('dispatch.token'); };
export const hasToken = () => !!token;
export async function api<T = any>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<T> {
  const r = await handle(opts.method || 'GET', '/api' + path, opts.body, token ? { Authorization: 'Bearer ' + token } : {});
  if (r.status < 200 || r.status >= 300) { if (r.status === 401 && path !== '/login') { setToken(''); location.reload(); } throw new Error(r.body?.error || 'Request failed'); }
  return r.body as T;
}

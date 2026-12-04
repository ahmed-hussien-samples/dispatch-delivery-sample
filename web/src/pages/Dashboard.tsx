import { useEffect, useState, useCallback } from 'react';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import type { Entity } from '../../shared/types.ts';
import { api } from '../lib/api.ts';
import { useAuth } from '../lib/auth.tsx';
import { useI18n } from '../lib/i18n.tsx';
import { cn } from '../lib/utils.ts';

type Row = Record<string, any>;
const COLS: { key: string; en: string; ar: string; next?: string; nextEn?: string; nextAr?: string }[] = [
  { key: 'new', en: 'New', ar: 'جديد', next: 'assigned', nextEn: 'Assign driver', nextAr: 'تعيين سائق' },
  { key: 'assigned', en: 'Assigned', ar: 'تم التعيين', next: 'out', nextEn: 'Send out', nextAr: 'إرسال' },
  { key: 'out', en: 'Out for delivery', ar: 'في الطريق', next: 'delivered', nextEn: 'Mark delivered', nextAr: 'تم التسليم' },
];
const DOT: Record<string, string> = { available: '#15803d', on_route: '#c2410c', off: '#78716c' };

// Dispatch board: live columns of open orders plus the driver roster. Advancing a card is a real server write.
export function Dashboard({ entities }: { entities: Entity[] }) {
  const { l, money, t, lang } = useI18n();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Row[] | null>(null);
  const [drivers, setDrivers] = useState<Row[]>([]);
  const [busy, setBusy] = useState('');
  const canWrite = !!entities.find((e) => e.key === 'orders')?.roles.write.includes(user?.role ?? '');
  const load = useCallback(async () => {
    const [o, d] = await Promise.all([api<Row[]>('/e/orders'), api<Row[]>('/e/drivers')]);
    setOrders(o); setDrivers(d);
  }, []);
  useEffect(() => { load().catch(() => setOrders([])); }, [load]);
  if (!orders) return null;
  const byId = new Map(drivers.map((d) => [d.id, d]));
  const open = orders.filter((o) => ['new', 'assigned', 'out'].includes(o.status));
  const cod = orders.reduce((s, o) => s + (Number(o.cod_collected) || 0), 0);
  const delivered = orders.filter((o) => o.status === 'delivered');
  const problems = orders.filter((o) => ['failed', 'returned'].includes(o.status));
  const advance = async (o: Row, next: string) => {
    setBusy(String(o.id));
    const body: Row = { status: next };
    if (next === 'assigned' && !o.driver_id) { const free = drivers.find((d) => d.status === 'available') ?? drivers[0]; if (free) body.driver_id = free.id; }
    if (next === 'delivered' && o.payment === 'cod') body.cod_collected = o.total;
    try { await api(`/e/orders/${o.id}`, { method: 'PUT', body }); await load(); } finally { setBusy(''); }
  };
  const stat = (v: string | number, label: string) => (<div className="min-w-0 sm:flex-1 sm:border-s sm:ps-4 sm:first:border-s-0 sm:first:ps-0"><div className="text-2xl font-bold tabular-nums sm:text-3xl">{v}</div><div className="text-xs text-muted-foreground sm:text-sm">{label}</div></div>);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold tracking-tight">{lang === 'ar' ? 'لوحة التوصيل' : 'Dispatch board'}</h1>
          <p className="text-sm text-muted-foreground">{new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'full' }).format(new Date())}</p></div>
        <div className="grid w-full min-w-0 grid-cols-2 gap-x-4 gap-y-4 rounded-lg border bg-card p-4 sm:flex sm:max-w-2xl sm:flex-1">
          {stat(open.length, lang === 'ar' ? 'طلبات مفتوحة' : 'Open orders')}
          {stat(orders.filter((o) => o.status === 'out').length, lang === 'ar' ? 'في الطريق' : 'On the road')}
          {stat(money(cod), lang === 'ar' ? 'تحصيل عند الاستلام' : 'COD collected')}
          {stat(problems.length, lang === 'ar' ? 'فشل أو مرتجع' : 'Failed / returned')}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="grid gap-4 md:grid-cols-3">
          {COLS.map((c) => {
            const list = open.filter((o) => o.status === c.key);
            return (
              <section key={c.key} className="rounded-lg bg-muted/70 p-3">
                <h2 className="mb-3 flex items-center justify-between text-sm font-semibold"><span>{lang === 'ar' ? c.ar : c.en}</span><span className="rounded bg-card px-2 py-0.5 text-xs tabular-nums">{list.length}</span></h2>
                <div className="space-y-3">
                  {list.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">{t('empty')}</p>}
                  {list.map((o) => (
                    <article key={o.id} className="rounded-md border bg-card p-3 shadow-sm">
                      <div className="flex items-center justify-between text-sm"><span className="font-semibold" dir="ltr">{o.number}</span><span className={cn('rounded px-1.5 py-0.5 text-xs font-medium', o.payment === 'cod' ? 'bg-amber-100 text-amber-900' : 'bg-green-100 text-green-900')}>{o.payment === 'cod' ? 'COD' : lang === 'ar' ? 'مدفوع' : 'Prepaid'}</span></div>
                      <div className="mt-1 text-sm">{o.customer}</div>
                      {o.address && <div className="mt-1 flex items-start gap-1 text-xs text-muted-foreground"><MapPin size={12} className="mt-0.5 shrink-0" />{o.address}</div>}
                      {o.phone && <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground" dir="ltr"><Phone size={12} />{o.phone}</div>}
                      <div className="mt-2 flex items-center justify-between text-sm"><span className="font-semibold tabular-nums">{money(o.total)}</span><span className="text-xs text-muted-foreground">{byId.get(o.driver_id)?.name ?? (lang === 'ar' ? 'بدون سائق' : 'No driver')}</span></div>
                      {canWrite && c.next && <button disabled={busy === String(o.id)} onClick={() => advance(o, c.next!)} className="mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-1 rounded-md bg-primary text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50">{lang === 'ar' ? c.nextAr : c.nextEn}<ArrowRight size={14} className="rtl:rotate-180" /></button>}
                    </article>))}
                </div>
              </section>);
          })}
        </div>
        <aside className="space-y-3">
          <h2 className="text-sm font-semibold">{lang === 'ar' ? 'السائقون' : 'Drivers'}</h2>
          <ul className="divide-y rounded-lg border bg-card">
            {drivers.map((d) => {
              const active = orders.filter((o) => o.driver_id === d.id && ['assigned', 'out'].includes(o.status)).length;
              const held = orders.filter((o) => o.driver_id === d.id).reduce((s, o) => s + (Number(o.cod_collected) || 0), 0);
              return (<li key={d.id} className="flex items-center gap-3 p-3 text-sm">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: DOT[d.status] ?? '#78716c' }} />
                <div className="min-w-0 flex-1"><div className="truncate font-medium">{d.name}</div><div className="truncate text-xs text-muted-foreground">{d.zone}</div></div>
                <div className="text-end text-xs"><div className="font-semibold tabular-nums">{active} {lang === 'ar' ? 'طلب' : 'active'}</div><div className="text-muted-foreground tabular-nums">{money(held)}</div></div>
              </li>);
            })}
          </ul>
          <p className="text-xs text-muted-foreground">{lang === 'ar' ? `${delivered.length} طلب تم تسليمه حتى الآن.` : `${delivered.length} orders delivered so far.`}</p>
        </aside>
      </div>
    </div>
  );
}

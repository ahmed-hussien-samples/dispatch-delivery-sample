// ===== RE-SKIN HERE: brand, colours, languages, modules, roles, dashboard, reports =====
import type { AppConfig } from './shared/types.ts';
import { makeTheme } from './shared/theme.ts';

export const config: AppConfig = {
  brand: {
    name: { en: 'Dispatch', ar: 'ديسباتش' },
    tagline: { en: 'Orders, drivers, status, COD', ar: 'الطلبات والسائقون والحالة والدفع عند الاستلام' },
    logo: import.meta.env.BASE_URL + 'logo.svg',          // light-background logo; /logo-dark.svg is used on dark surfaces
    logoDark: import.meta.env.BASE_URL + 'logo-dark.svg',
    currency: 'EGP',
  },
  theme: (() => { const t = makeTheme({ primary: '#c2410c', primaryDark: '#fb923c', primaryDarkText: '#1a0b02', sidebar: '#1c1917', sidebarDark: '#0c0a09' }); t.light.background = '#f6f3ee'; t.light.muted = '#ece7df'; t.light.border = '#ddd5c8'; t.light['muted-foreground'] = '#5f574c'; return t; })(),
  languages: { enabled: ['en', 'ar'], default: 'en' },
  modules: { orders: true, drivers: true, settlements: true, reports: true },
  roles: [
    { key: 'admin', label: { en: 'Admin', ar: 'مدير النظام' } },
    { key: 'dispatcher', label: { en: 'Dispatcher', ar: 'منسق التوصيل' } },
    { key: 'accountant', label: { en: 'Accountant', ar: 'محاسب' } },
    { key: 'viewer', label: { en: 'Viewer', ar: 'مشاهد' } },
  ],
  sampleBanner: true,
  whatsappTemplate: {
    en: 'Hi {name}, your order is on its way. The driver will call you on arrival.',
    ar: 'مرحباً {name}، طلبك في الطريق إليك. سيتصل بك السائق عند الوصول.',
  },
  dashboard: {
    cards: [
      { label: { en: 'Open orders', ar: 'طلبات مفتوحة' }, entity: 'orders', agg: 'count', where: { field: 'status', in: ['new', 'assigned', 'out'] } },
      { label: { en: 'Out for delivery', ar: 'في الطريق' }, entity: 'orders', agg: 'count', where: { field: 'status', in: ['out'] } },
      { label: { en: 'COD collected by drivers', ar: 'محصل بواسطة السائقين' }, entity: 'orders', agg: 'sum', field: 'cod_collected', format: 'money' },
      { label: { en: 'COD handed to office', ar: 'تم تسليمه للمكتب' }, entity: 'settlements', agg: 'sum', field: 'amount', format: 'money' },
    ],
    charts: [
      { label: { en: 'Orders by status', ar: 'الطلبات حسب الحالة' }, entity: 'orders', groupBy: 'status', agg: 'count' },
      { label: { en: 'Order value by status', ar: 'قيمة الطلبات حسب الحالة' }, entity: 'orders', groupBy: 'status', agg: 'sum', field: 'total' },
    ],
  },
  reports: [
    { key: 'orders-month', label: { en: 'Orders by month and status', ar: 'الطلبات شهرياً حسب الحالة' }, entity: 'orders', dateField: 'date', period: 'month', groupField: 'status', sumFields: ['total'] },
    { key: 'cod-driver', label: { en: 'COD collected by driver', ar: 'التحصيل عند الاستلام حسب السائق' }, entity: 'orders', dateField: 'date', period: 'none', groupField: 'driver_id', sumFields: ['total', 'cod_collected'], where: { field: 'payment', in: ['cod'] } },
    { key: 'handover', label: { en: 'Cash handed to office by driver', ar: 'النقدية المسلمة للمكتب حسب السائق' }, entity: 'settlements', dateField: 'date', period: 'month', groupField: 'driver_id', sumFields: ['amount'] },
  ],
  nav: [{ page: 'dashboard' }, { entity: 'orders' }, { entity: 'drivers' }, { entity: 'settlements' }, { page: 'reports' }, { page: 'users' }],
};

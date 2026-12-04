import type { Entity } from './shared/types.ts';
const ALL = ['admin', 'dispatcher', 'accountant', 'viewer'];
const OPS = ['admin', 'dispatcher'];
export const entities: Entity[] = [
  {
    key: 'drivers', module: 'drivers', icon: 'Truck', label: { singular: { en: 'Driver', ar: 'سائق' }, plural: { en: 'Drivers', ar: 'السائقون' } },
    titleField: 'name', statusField: 'status', roles: { read: ALL, write: OPS, delete: ['admin'] },
    fields: [
      { key: 'name', type: 'text', required: true, list: true, label: { en: 'Name', ar: 'الاسم' } },
      { key: 'phone', type: 'phone', list: true, label: { en: 'Phone (with country code)', ar: 'الهاتف (مع رمز الدولة)' } },
      { key: 'vehicle', type: 'select', list: true, default: 'bike', label: { en: 'Vehicle', ar: 'المركبة' }, options: [
        { value: 'bike', label: { en: 'Motorbike', ar: 'دراجة نارية' } }, { value: 'car', label: { en: 'Car', ar: 'سيارة' } }, { value: 'van', label: { en: 'Van', ar: 'فان' } }] },
      { key: 'zone', type: 'text', list: true, label: { en: 'Zone', ar: 'المنطقة' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'available', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'available', label: { en: 'Available', ar: 'متاح' }, tone: 'green' }, { value: 'on_route', label: { en: 'On route', ar: 'في الطريق' }, tone: 'blue' }, { value: 'off', label: { en: 'Off duty', ar: 'خارج الخدمة' }, tone: 'gray' }] },
    ],
  },
  {
    key: 'orders', module: 'orders', icon: 'Package', label: { singular: { en: 'Order', ar: 'طلب' }, plural: { en: 'Orders', ar: 'الطلبات' } },
    titleField: 'number', statusField: 'status', board: true, printable: { title: { en: 'Delivery slip', ar: 'بوليصة توصيل' }, partyField: 'driver_id', numberField: 'number', dateField: 'date' },
    roles: { read: ALL, write: OPS, delete: ['admin'] }, sort: { field: 'date', dir: 'desc' },
    fields: [
      { key: 'number', type: 'text', required: true, list: true, label: { en: 'Order no.', ar: 'رقم الطلب' } },
      { key: 'date', type: 'date', required: true, list: true, label: { en: 'Date', ar: 'التاريخ' } },
      { key: 'customer', type: 'text', required: true, list: true, label: { en: 'Customer', ar: 'العميل' } },
      { key: 'phone', type: 'phone', label: { en: 'Customer phone (with country code)', ar: 'هاتف العميل (مع رمز الدولة)' } },
      { key: 'address', type: 'text', list: true, label: { en: 'Address', ar: 'العنوان' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'new', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'new', label: { en: 'New', ar: 'جديد' }, tone: 'gray' }, { value: 'assigned', label: { en: 'Assigned', ar: 'تم التعيين' }, tone: 'blue' },
        { value: 'out', label: { en: 'Out for delivery', ar: 'في الطريق' }, tone: 'amber' }, { value: 'delivered', label: { en: 'Delivered', ar: 'تم التسليم' }, tone: 'green' },
        { value: 'failed', label: { en: 'Failed', ar: 'فشل التسليم' }, tone: 'red' }, { value: 'returned', label: { en: 'Returned', ar: 'مرتجع' }, tone: 'red' }] },
      { key: 'driver_id', type: 'ref', ref: 'drivers', list: true, label: { en: 'Driver', ar: 'السائق' } },
      { key: 'items', type: 'items', label: { en: 'Items', ar: 'الأصناف' }, default: [] },
      { key: 'subtotal', type: 'money', computed: { op: 'items', from: 'items' }, label: { en: 'Items total', ar: 'إجمالي الأصناف' } },
      { key: 'fee', type: 'money', default: 0, label: { en: 'Delivery fee', ar: 'رسوم التوصيل' } },
      { key: 'total', type: 'money', list: true, computed: { op: 'sum', add: ['subtotal', 'fee'] }, label: { en: 'Order total', ar: 'إجمالي الطلب' } },
      { key: 'payment', type: 'select', required: true, list: true, default: 'cod', label: { en: 'Payment', ar: 'الدفع' }, options: [
        { value: 'cod', label: { en: 'Cash on delivery', ar: 'عند الاستلام' }, tone: 'amber' }, { value: 'prepaid', label: { en: 'Prepaid', ar: 'مدفوع مسبقاً' }, tone: 'green' }] },
      { key: 'cod_collected', type: 'money', default: 0, label: { en: 'COD collected by driver', ar: 'المحصل بواسطة السائق' } },
      { key: 'notes', type: 'textarea', label: { en: 'Notes', ar: 'ملاحظات' } },
    ],
  },
  {
    key: 'settlements', module: 'settlements', icon: 'Coins', label: { singular: { en: 'Cash handover', ar: 'تسليم نقدية' }, plural: { en: 'COD handovers', ar: 'تسليمات التحصيل' } },
    titleField: 'note', roles: { read: ALL, write: ['admin', 'accountant'], delete: ['admin'] }, sort: { field: 'date', dir: 'desc' },
    fields: [
      { key: 'driver_id', type: 'ref', ref: 'drivers', required: true, list: true, label: { en: 'Driver', ar: 'السائق' } },
      { key: 'date', type: 'date', required: true, list: true, label: { en: 'Date', ar: 'التاريخ' } },
      { key: 'amount', type: 'money', required: true, list: true, label: { en: 'Cash handed to office', ar: 'النقدية المسلمة للمكتب' } },
      { key: 'note', type: 'text', list: true, label: { en: 'Note', ar: 'ملاحظة' } },
    ],
  },
];

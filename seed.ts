import { addUsers, day, put } from './shared/seedutil.ts';
export async function seed(db: any, ctx0: any) {
  const ctx = { ...ctx0, db };
  await addUsers(ctx, [['Nour Admin', 'admin@demo.test', 'admin'], ['Dina Dispatcher', 'dispatcher@demo.test', 'dispatcher'], ['Amal Accountant', 'accountant@demo.test', 'accountant'], ['Vera Viewer', 'viewer@demo.test', 'viewer']]);
  const D: [string, string, string, string, string][] = [['Mahmoud Ali', '+201000000041', 'bike', 'Nasr City', 'on_route'], ['Ibrahim Saad', '+201000000042', 'bike', 'Maadi', 'available'], ['Khaled Nabil', '+201000000043', 'van', 'Giza', 'on_route'], ['Sherif Wahba', '+201000000044', 'car', 'Heliopolis', 'off']];
  const d: number[] = [];
  for (const [name, phone, vehicle, zone, status] of D) d.push((await put(ctx, 'drivers', { name, phone, vehicle, zone, status }))!);
  const names = ['Hana Magdy', 'Samir Atef', 'Yara Fouad', 'Adham Lotfy', 'Nadia Kamel', 'Bassem Yehia', 'Mai Ashraf', 'Tarek Anwar', 'Lamia Sharaf', 'Fady Gerges', 'Rasha Mounir', 'Hossam Eid'];
  const items = [[['Pizza large', 2, 180]], [['Grocery box', 1, 650]], [['Phone case', 3, 120], ['Charger', 1, 250]], [['Documents parcel', 1, 90]], [['Office supplies', 4, 75]], [['Flowers bouquet', 1, 420]]];
  // [name idx, day offset, status, driver idx|-1, payment]
  const O: [number, number, string, number, string][] = [
    [0, -9, 'delivered', 0, 'cod'], [1, -8, 'delivered', 1, 'cod'], [2, -8, 'delivered', 2, 'prepaid'], [3, -6, 'delivered', 0, 'cod'], [4, -5, 'returned', 2, 'cod'],
    [5, -4, 'delivered', 1, 'cod'], [6, -3, 'failed', 3, 'cod'], [7, -2, 'delivered', 2, 'cod'], [8, -1, 'delivered', 0, 'cod'], [9, 0, 'out', 0, 'cod'],
    [10, 0, 'out', 2, 'cod'], [11, 0, 'assigned', 1, 'cod'], [0, 0, 'new', -1, 'cod'], [3, 0, 'new', -1, 'prepaid'],
  ];
  let n = 1;
  for (const [ni, off, status, di, payment] of O) {
    const it = items[n % items.length].map(([desc, qty, price]) => ({ desc, qty, price }));
    const fee = 30 + (n % 3) * 10;
    const total = it.reduce((s: number, i: any) => s + i.qty * i.price, 0) + fee;
    await put(ctx, 'orders', { number: `ORD-${2000 + n++}`, date: day(off), customer: names[ni], phone: '+2010000001' + String(10 + ni), address: `${10 + ni} Sample St, Cairo`, status, driver_id: di >= 0 ? d[di] : null, items: it, fee, payment, cod_collected: status === 'delivered' && payment === 'cod' ? total : 0, notes: '' });
  }
  await put(ctx, 'settlements', { driver_id: d[0], date: day(-4), amount: 1200, note: 'Weekly handover' });
  await put(ctx, 'settlements', { driver_id: d[1], date: day(-3), amount: 600, note: 'Handover' });
}

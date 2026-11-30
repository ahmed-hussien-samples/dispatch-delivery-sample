# Dispatch: delivery and order management

Orders with status board (New, Assigned, Out for delivery, Delivered, Failed, Returned), line items, delivery fee, cash on delivery (COD) versus prepaid, drivers with vehicle, zone and availability, and COD tracking: the amount each driver collected per order, and a record of cash handed to the office. Reports: orders by month and status, COD collected by driver, cash handed over by driver (CSV export). Printable delivery slip. WhatsApp button on orders and drivers (opens WhatsApp with a prefilled "on its way" message, nothing auto-sent). Roles: admin, dispatcher, accountant, viewer. English and Arabic (RTL), light and dark, mobile first.

**Known gaps:** there is no driver login or driver-only phone view yet (dispatchers update statuses; row-level "driver sees only own orders" is not implemented), no map or live GPS, no automatic assignment, no customer tracking page, and the COD balance per driver is the difference between two report totals rather than a single running ledger. The Postgres adapter was not run against a live Postgres in this build.


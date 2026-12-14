import store from "../../../data/products.json";
import getDb from "../../../lib/mongodb";

export async function POST(request) {
  const { cart, coupon } = await request.json();
  const db = await getDb();
  const products = await db.collection("products").find().toArray();

  const items = [];
  for (const { id, qty } of Array.isArray(cart) ? cart : []) {
    const p = products.find((x) => x.id === Number(id));
    if (!p || !Number.isInteger(qty) || qty < 1) {
      return Response.json({ message: "Invalid cart." }, { status: 400 });
    }
    items.push({ id: p.id, name: p.name, price: p.price, qty });
  }

  if (!items.length) {
    return Response.json({ message: "Your cart is empty." }, { status: 400 });
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const rate = Object.hasOwn(store.coupons, coupon) ? store.coupons[coupon] : 0;
  const net = subtotal - Math.round(subtotal * rate);
  const total = net + (net >= store.freeShipAt ? 0 : store.shippingFee);
  const orderId = "SE" + Date.now();

  await db.collection("orders").insertOne({ orderId, items, total, date: new Date() });

  return Response.json({ orderId, total }, { status: 201 });
}
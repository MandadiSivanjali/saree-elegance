import { auth } from "../../../auth";
import store from "../../../data/products.json";
import getDb from "../../../lib/mongodb";

export const dynamic = "force-dynamic";

const clean = (value) => String(value ?? "").trim();

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json(
      { message: "Please log in to place an order." },
      { status: 401 }
    );
  }

  const { cart, coupon, address } = await request.json();

  const shipTo = {
    name: clean(address?.name),
    phone: clean(address?.phone),
    line1: clean(address?.line1),
    city: clean(address?.city),
    state: clean(address?.state),
    pincode: clean(address?.pincode),
  };

  if (!shipTo.name || !shipTo.line1 || !shipTo.city || !shipTo.state) {
    return Response.json(
      { message: "Please fill in all delivery details." },
      { status: 400 }
    );
  }
  if (!/^\d{10}$/.test(shipTo.phone)) {
    return Response.json(
      { message: "Enter a valid 10-digit phone number." },
      { status: 400 }
    );
  }
  if (!/^\d{6}$/.test(shipTo.pincode)) {
    return Response.json(
      { message: "Enter a valid 6-digit pincode." },
      { status: 400 }
    );
  }

  // Merge the cart into { productId -> quantity }
  const wanted = new Map();
  for (const item of Array.isArray(cart) ? cart : []) {
    const id = Number(item?.id);
    const qty = item?.qty;
    if (!Number.isInteger(id) || !Number.isInteger(qty) || qty < 1) {
      return Response.json({ message: "Invalid cart." }, { status: 400 });
    }
    wanted.set(id, (wanted.get(id) || 0) + qty);
  }
  if (!wanted.size) {
    return Response.json({ message: "Your cart is empty." }, { status: 400 });
  }

  const db = await getDb();
  const products = db.collection("products");
  const reserved = [];
  const items = [];

  // Puts stock back if something goes wrong part-way
  const release = async () => {
    for (const { id, qty } of reserved) {
      await products.updateOne({ id }, { $inc: { stock: qty } });
    }
  };

  try {
    for (const [id, qty] of wanted) {
      const product = await products.findOne({ id, status: { $nin: ["draft", "removed"] } });
      if (!product) {
        await release();
        return Response.json({ message: "Invalid cart." }, { status: 400 });
      }

      // Takes the stock only if enough is left
      const result = await products.updateOne(
        { id, stock: { $gte: qty } },
        { $inc: { stock: -qty } }
      );
      if (result.modifiedCount !== 1) {
        await release();
        const left = Math.max(0, Number(product.stock) || 0);
        return Response.json(
          {
            message: left
              ? `Sorry, only ${left} left of ${product.name}.`
              : `Sorry, ${product.name} is out of stock.`,
          },
          { status: 409 }
        );
      }

      reserved.push({ id, qty });
      items.push({ id, name: product.name, price: product.price, qty });
    }

    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const code = clean(coupon).toUpperCase();
    const rate = Object.hasOwn(store.coupons, code) ? store.coupons[code] : 0;
    const discount = Math.round(subtotal * rate);
    const net = subtotal - discount;
    const shipping = net >= store.freeShipAt ? 0 : store.shippingFee;
    const total = net + shipping;
    const orderId = "SE" + Date.now();

    await db.collection("orders").insertOne({
      orderId,
      userId: session.user.id,
      email: session.user.email,
      items,
      subtotal,
      discount,
      shipping,
      total,
      address: shipTo,
      status: "placed",
      paymentStatus: "pending",
      date: new Date(),
    });

    return Response.json({ orderId, total }, { status: 201 });
  } catch (error) {
    await release();
    return Response.json(
      { message: "Could not place the order. Please try again." },
      { status: 500 }
    );
  }
}
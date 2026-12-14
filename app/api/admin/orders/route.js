import requireAdmin from "../../../../lib/requireAdmin";
import getDb from "../../../../lib/mongodb";

export const dynamic = "force-dynamic";

const STATUSES = ["placed", "paid", "packed", "shipped", "delivered", "cancelled"];

export async function GET() {
  if (!(await requireAdmin())) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  const db = await getDb();
  const orders = await db
    .collection("orders")
    .find({}, { projection: { _id: 0 } })
    .sort({ date: -1 })
    .limit(200)
    .toArray();

  return Response.json(orders);
}

export async function PATCH(request) {
  if (!(await requireAdmin())) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  const { orderId, status } = await request.json();
  if (!orderId || !STATUSES.includes(status)) {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  const db = await getDb();
  const orders = db.collection("orders");

  if (status === "cancelled") {
    // Cancelling puts the stock back (only once)
    const order = await orders.findOneAndUpdate(
      { orderId, status: { $ne: "cancelled" } },
      { $set: { status } },
      { returnDocument: "before" }
    );
    if (!order) {
      return Response.json(
        { message: "Order not found or already cancelled." },
        { status: 409 }
      );
    }
    for (const item of order.items || []) {
      await db
        .collection("products")
        .updateOne({ id: item.id }, { $inc: { stock: item.qty } });
    }
  } else {
    const result = await orders.updateOne(
      { orderId, status: { $ne: "cancelled" } },
      { $set: { status } }
    );
    if (result.matchedCount === 0) {
      return Response.json(
        { message: "Order not found, or it was cancelled." },
        { status: 409 }
      );
    }
  }

  return Response.json({ orderId, status });
}
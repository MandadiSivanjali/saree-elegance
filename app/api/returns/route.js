import { auth } from "../../../auth";
import getDb from "../../../lib/mongodb";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return Response.json({ message: "Please log in first." }, { status: 401 });
  }

  const { orderId, reason } = await request.json();
  const text = String(reason || "").trim();
  if (!orderId || text.length < 5) {
    return Response.json({ message: "Please tell us the reason." }, { status: 400 });
  }

  const db = await getDb();
  const order = await db.collection("orders").findOne({ orderId, userId });
  if (!order) {
    return Response.json({ message: "Order not found." }, { status: 404 });
  }
  if (order.status !== "delivered") {
    return Response.json(
      { message: "Returns can be requested only after delivery." },
      { status: 400 }
    );
  }
  if (await db.collection("returns").findOne({ orderId })) {
    return Response.json(
      { message: "A return was already requested for this order." },
      { status: 409 }
    );
  }

  await db.collection("returns").insertOne({
    returnId: "R" + Date.now(),
    orderId,
    userId,
    email: session.user.email,
    items: order.items,
    total: order.total,
    reason: text.slice(0, 500),
    status: "requested",
    date: new Date().toISOString(),
  });

  return Response.json({ ok: true }, { status: 201 });
}
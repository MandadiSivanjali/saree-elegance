
import { ObjectId } from "mongodb";
import requireAdmin from "../../../../lib/requireAdmin";
import getDb from "../../../../lib/mongodb";

export const dynamic = "force-dynamic";

async function ordersCollection() {
  const db = await getDb();
  return db.collection("orders");
}

function orderFilter(id) {
  const filters = [
    { id },
    { orderId: id },
    { orderNumber: id },
  ];

  if (ObjectId.isValid(String(id))) {
    filters.push({ _id: new ObjectId(String(id)) });
  }

  return { $or: filters };
}

const ALLOWED_STATUSES = [
  "placed",
  "paid",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

export async function GET() {
  try {
    if (!(await requireAdmin())) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const orders = await (await ordersCollection())
      .find({})
      .sort({ date: -1 })
      .toArray();

    return Response.json(
      orders.map((order) => ({
        ...order,
        id: order.id ?? order.orderId ?? order._id.toString(),
        _id: order._id.toString(),
      }))
    );
  } catch (error) {
    console.error("Admin orders GET:", error);
    return Response.json(
      { message: "Could not load orders." },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    if (!(await requireAdmin())) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();

    if (!body.id) {
      return Response.json(
        { message: "Order ID is required." },
        { status: 400 }
      );
    }

    if (!ALLOWED_STATUSES.includes(body.status)) {
      return Response.json(
        { message: "Invalid order status." },
        { status: 400 }
      );
    }

    if (body.status === "cancelled") {
      return Response.json(
        {
          message:
            "Cancellation is temporarily disabled until automatic stock restoration is configured.",
        },
        { status: 400 }
      );
    }

    const result = await (await ordersCollection()).updateOne(
      orderFilter(body.id),
      {
        $set: {
          status: body.status,
          updatedAt: new Date(),
        },
      }
    );

    if (!result.matchedCount) {
      return Response.json(
        { message: "Order not found." },
        { status: 404 }
      );
    }

    return Response.json({ message: "Order status updated." });
  } catch (error) {
    console.error("Admin orders PATCH:", error);
    return Response.json(
      { message: "Could not update order." },
      { status: 500 }
    );
  }
}

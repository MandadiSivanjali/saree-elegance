import requireAdmin from "../../../../lib/requireAdmin";
import getDb from "../../../../lib/mongodb";

export const dynamic = "force-dynamic";

const STATUSES = ["requested", "approved", "rejected", "received", "refunded"];

export async function GET() {
  if (!(await requireAdmin())) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }
  const db = await getDb();
  const list = await db
    .collection("returns")
    .find({}, { projection: { _id: 0 } })
    .sort({ date: -1 })
    .limit(200)
    .toArray();
  return Response.json(list);
}

export async function PATCH(request) {
  if (!(await requireAdmin())) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }
  const { returnId, status } = await request.json();
  if (!returnId || !STATUSES.includes(status)) {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }
  const db = await getDb();
  const result = await db
    .collection("returns")
    .updateOne({ returnId }, { $set: { status } });
  if (result.matchedCount === 0) {
    return Response.json({ message: "Return not found." }, { status: 404 });
  }
  return Response.json({ returnId, status });
}
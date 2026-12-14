import requireAdmin from "../../../../lib/requireAdmin";
import getDb from "../../../../lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await requireAdmin())) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  const db = await getDb();
  const products = await db
    .collection("products")
    .find({}, { projection: { _id: 0, id: 1, name: 1, cat: 1, price: 1, stock: 1 } })
    .sort({ id: 1 })
    .toArray();

  return Response.json(products);
}

export async function PATCH(request) {
  if (!(await requireAdmin())) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  const { id, stock } = await request.json();
  if (!Number.isInteger(id) || !Number.isInteger(stock) || stock < 0) {
    return Response.json(
      { message: "Stock must be a whole number, 0 or more." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const result = await db
    .collection("products")
    .updateOne({ id }, { $set: { stock } });

  if (result.matchedCount === 0) {
    return Response.json({ message: "Product not found." }, { status: 404 });
  }
  return Response.json({ id, stock });
}
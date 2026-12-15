import getDb from "../../../lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await getDb();
  const products = await db
    .collection("products")
    .find({ status: { $nin: ["draft", "removed"] } }, { projection: { _id: 0 } })
    .sort({ _id: 1 })
    .toArray();

  return Response.json(products);
}

import getDb from "../../../lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();

    const products = await db
      .collection("products")
      .find(
        {
          status: { $nin: ["draft", "removed"] },
        },
        {
          projection: { _id: 0 },
        }
      )
      .sort({ _id: 1 })
      .toArray();

    return Response.json(products);
  } catch (error) {
    console.error("Public products API error:", error);

    return Response.json(
      { message: "Could not load products." },
      { status: 500 }
    );
  }
}

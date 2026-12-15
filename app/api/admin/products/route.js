
import { randomUUID } from "node:crypto";
import { ObjectId } from "mongodb";
import requireAdmin from "../../../../lib/requireAdmin";
import getDb from "../../../../lib/mongodb";

export const dynamic = "force-dynamic";

const collection = async () => {
  const db = await getDb();
  return db.collection("products");
};

function productValues(body, partial = false) {
  const values = {};

  const textFields = ["name", "cat", "fabric", "work", "desc", "image"];
  for (const field of textFields) {
    if (body[field] !== undefined) {
      values[field] = String(body[field]).trim();
    }
  }

  if (body.price !== undefined) {
    values.price = Number(body.price);
  }

  if (body.old !== undefined) {
    values.old = body.old === "" || body.old === null ? null : Number(body.old);
  }

  if (body.stock !== undefined) {
    values.stock = Number(body.stock);
  }

  if (body.status !== undefined) {
    values.status = body.status;
  }

  if (
    (!partial && (!values.name || !Number.isFinite(values.price) || values.price < 0)) ||
    (values.price !== undefined && (!Number.isFinite(values.price) || values.price < 0)) ||
    (values.old !== undefined && values.old !== null && (!Number.isFinite(values.old) || values.old < 0)) ||
    (values.stock !== undefined && (!Number.isInteger(values.stock) || values.stock < 0)) ||
    (values.status !== undefined && !["published", "draft"].includes(values.status))
  ) {
    throw new Error("Please check the product details and try again.");
  }

  return values;
}

function productFilter(id) {
  const filters = [{ id }];

  if (ObjectId.isValid(String(id))) {
    filters.push({ _id: new ObjectId(String(id)) });
  }

  return { $or: filters };
}

// Get all products for the admin, including drafts and sold-out items.
export async function GET() {
  try {
    if (!(await requireAdmin())) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const products = await (await collection())
      .find({})
      .sort({ name: 1 })
      .toArray();

    const result = products.map(({ _id, ...product }) => ({
      ...product,
      id: product.id ?? _id.toString(),
    }));

    return Response.json(result);
  } catch (error) {
    console.error("Admin products GET:", error);
    return Response.json(
      { message: "Could not load products." },
      { status: 500 }
    );
  }
}

// Add a new saree.
export async function POST(request) {
  try {
    if (!(await requireAdmin())) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const values = productValues(body);

    const products = await collection();

    const product = {
      id: randomUUID(),
      ...values,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await products.insertOne(product);

    return Response.json(
      { message: "Saree added successfully.", product: { ...product } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin products POST:", error);
    return Response.json(
      { message: error.message || "Could not add saree." },
      { status: 400 }
    );
  }
}

// Edit a saree, change its stock, or change its publication status.
export async function PATCH(request) {
  try {
    if (!(await requireAdmin())) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();

    if (body.id === undefined || body.id === null || body.id === "") {
      return Response.json({ message: "Product ID is required." }, { status: 400 });
    }

    const values = productValues(body, true);

    if (Object.keys(values).length === 0) {
      return Response.json({ message: "No changes provided." }, { status: 400 });
    }

    values.updatedAt = new Date();

    const result = await (await collection()).updateOne(
      productFilter(body.id),
      { $set: values }
    );

    if (!result.matchedCount) {
      return Response.json({ message: "Saree not found." }, { status: 404 });
    }

    return Response.json({ message: "Saree updated successfully." });
  } catch (error) {
    console.error("Admin products PATCH:", error);
    return Response.json(
      { message: error.message || "Could not update saree." },
      { status: 400 }
    );
  }
}

// Remove a saree.
export async function DELETE(request) {
  try {
    if (!(await requireAdmin())) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();

    if (body.id === undefined || body.id === null || body.id === "") {
      return Response.json({ message: "Product ID is required." }, { status: 400 });
    }

    const result = await (await collection()).deleteOne(productFilter(body.id));

    if (!result.deletedCount) {
      return Response.json({ message: "Saree not found." }, { status: 404 });
    }

    return Response.json({ message: "Saree removed successfully." });
  } catch (error) {
    console.error("Admin products DELETE:", error);
    return Response.json(
      { message: "Could not remove saree." },
      { status: 500 }
    );
  }
}

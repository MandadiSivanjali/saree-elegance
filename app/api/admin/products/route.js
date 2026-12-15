import requireAdmin from "../../../../lib/requireAdmin";
import getDb from "../../../../lib/mongodb";

export const dynamic = "force-dynamic";

const fail = (message, status) => Response.json({ message }, { status });
const products = async () => (await getDb()).collection("products");

function pick(body) {
  const out = {};
  for (const k of ["name", "cat", "fabric", "work", "desc"])
    if (k in body) out[k] = String(body[k]).trim();
  for (const k of ["price", "old", "stock"]) {
    if (!(k in body)) continue;
    const n = Number(body[k]);
    if (!Number.isInteger(n) || n < 0) return null;
    out[k] = n;
  }
  if (["published", "draft"].includes(body.status)) out.status = body.status;
  return out;
}

export async function GET() {
  if (!(await requireAdmin())) return fail("Forbidden", 403);
  const list = await (await products())
        .find({ status: { $nin: ["draft", "removed"] } }, { projection: { _id: 0 } })
    .sort({ id: 1 })
    .toArray();
  return Response.json(list);
}

export async function POST(request) {
  if (!(await requireAdmin())) return fail("Forbidden", 403);
  const data = pick(await request.json());
  if (!data?.name || !data.cat || !data.price) return fail("Name, category and price are needed.", 400);

  const col = await products();
  const last = await col.find().sort({ id: -1 }).limit(1).next();
  await col.insertOne({
    rating: 0, reviews: 0, badge: "", c1: "#7a1230", c2: "#c2185b", c3: "#f5d98b",
    fabric: "", work: "", desc: "", stock: 0, status: "draft",
    ...data,
    old: data.old || data.price,
    id: (last?.id || 0) + 1,
  });
  return Response.json({ ok: true }, { status: 201 });
}

export async function PATCH(request) {
  if (!(await requireAdmin())) return fail("Forbidden", 403);
  const { id, ...rest } = await request.json();
  const data = pick(rest);
  if (!Number.isInteger(id) || !data || !Object.keys(data).length) return fail("Invalid details.", 400);
  await (await products()).updateOne({ id }, { $set: data });
  return Response.json({ ok: true });
}

export async function DELETE(request) {
  if (!(await requireAdmin())) return fail("Forbidden", 403);
  const { id } = await request.json();
  if (!Number.isInteger(id)) return fail("Invalid details.", 400);
  await (await products()).updateOne({ id }, { $set: { status: "removed" } });
  return Response.json({ ok: true });
}
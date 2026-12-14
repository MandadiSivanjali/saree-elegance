import bcrypt from "bcryptjs";
import getDb from "../../../lib/mongodb";

export async function POST(request) {
  const { name, email, password } = await request.json();

  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanName = String(name || "").trim();

  if (!cleanName || !cleanEmail || !password) {
    return Response.json(
      { message: "Please fill in all required fields." },
      { status: 400 }
    );
  }
  if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
    return Response.json({ message: "Enter a valid email." }, { status: 400 });
  }
  if (String(password).length < 8) {
    return Response.json(
      { message: "Password must be at least 8 characters." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const users = db.collection("users");
  await users.createIndex({ email: 1 }, { unique: true });

  try {
    await users.insertOne({
      name: cleanName,
      email: cleanEmail,
      passwordHash: await bcrypt.hash(String(password), 10),
      role: "customer",
      createdAt: new Date(),
    });
  } catch (error) {
    if (error.code === 11000) {
      return Response.json(
        { message: "An account with this email already exists." },
        { status: 409 }
      );
    }
    throw error;
  }

  return Response.json({ message: "Account created!" }, { status: 201 });
}
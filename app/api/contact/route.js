import getDb from "../../../lib/mongodb";

export async function POST(request) {
  const { name, email, phone, message } = await request.json();

  if (!name || !email || !message) {
    return Response.json(
      { message: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const db = await getDb();
  await db.collection("messages").insertOne({
    name: String(name),
    email: String(email),
    phone: String(phone || ""),
    message: String(message),
    date: new Date(),
  });

  return Response.json(
    { message: "Your message was submitted successfully!" },
    { status: 201 }
  );
}
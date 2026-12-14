import fs from "fs";
import path from "path";

export async function POST(request) {
  const { name, email, phone, message } = await request.json();

  if (!name || !email || !message) {
    return Response.json(
      { message: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const filePath = path.join(process.cwd(), "messages.json");

  let messages = [];
  if (fs.existsSync(filePath)) {
    messages = JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  messages.push({ name, email, phone, message, date: new Date().toISOString() });
  fs.writeFileSync(filePath, JSON.stringify(messages, null, 2));

  return Response.json(
    { message: "Your message was submitted successfully!" },
    { status: 201 }
  );
}
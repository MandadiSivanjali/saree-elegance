import { cookies } from "next/headers";
import { COOKIE, checkLogin, createToken } from "../../../../lib/adminSession";

export async function POST(request) {
  const { username, password } = await request.json();

  if (!checkLogin(username, password)) {
    await new Promise((r) => setTimeout(r, 1000)); // slows down guessing
    return Response.json({ message: "Wrong username or password." }, { status: 401 });
  }

  (await cookies()).set(COOKIE, createToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 8 * 60 * 60,
  });

  return Response.json({ ok: true });
}
export async function DELETE() {
  (await cookies()).delete(COOKIE);
  return Response.json({ ok: true });
}
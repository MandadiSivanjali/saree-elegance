
import { cookies } from "next/headers";
import {
  COOKIE,
  checkLogin,
  createToken,
} from "../../../../lib/adminSession";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!checkLogin(username, password)) {
      return Response.json(
        { message: "Incorrect username or password." },
        { status: 401 }
      );
    }

    const token = createToken();

    (await cookies()).set(COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 8 * 60 * 60,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Admin login error:", error);

    return Response.json(
      { message: "Login failed. Check your server configuration." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  (await cookies()).delete(COOKIE);
  return Response.json({ ok: true });
}

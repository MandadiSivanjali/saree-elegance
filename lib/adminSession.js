
import crypto from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "admin_session";

function getSecret() {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) throw new Error("ADMIN_SECRET is not configured");
  return secret;
}

function sign(value) {
  return crypto
    .createHmac("sha256", getSecret())
    .update(value)
    .digest("hex");
}

function safeEqual(a, b) {
  const first = crypto.createHash("sha256").update(String(a)).digest();
  const second = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(first, second);
}

export function checkLogin(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPassword) return false;

  return (
    safeEqual(username, expectedUser) &&
    safeEqual(password, expectedPassword)
  );
}

export function createToken() {
  const expires = String(Date.now() + 8 * 60 * 60 * 1000);
  return `${expires}.${sign(expires)}`;
}

export async function isAdmin() {
  try {
    if (!process.env.ADMIN_SECRET) return false;

    const token = (await cookies()).get(COOKIE)?.value;
    if (!token) return false;

    const [expires, signature] = token.split(".");
    if (!expires || !signature) return false;
    if (Number(expires) <= Date.now()) return false;

    return safeEqual(signature, sign(expires));
  } catch {
    return false;
  }
}

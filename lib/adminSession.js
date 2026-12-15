import crypto from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "admin_session";

const sign = (v) =>
  crypto.createHmac("sha256", process.env.ADMIN_SECRET).update(v).digest("hex");

const hash = (v) => crypto.createHash("sha256").update(String(v)).digest();
const same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));

export function checkLogin(username, password) {
  const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD) return false;
  return same(username, ADMIN_USERNAME) && same(password, ADMIN_PASSWORD);
}

export function createToken() {
  const expires = String(Date.now() + 8 * 60 * 60 * 1000); // 8 hours
  return expires + "." + sign(expires);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value || "";
  const [expires, signature] = token.split(".");
  if (!process.env.ADMIN_SECRET || !signature) return false;
  return same(signature, sign(expires)) && Number(expires) > Date.now();
}
import { isAdmin } from "./adminSession";

export default async function requireAdmin() {
  return (await isAdmin()) ? true : null;
}
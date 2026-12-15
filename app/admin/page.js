import { isAdmin } from "../../lib/adminSession";
import AdminLogin from "./AdminLogin";

export const dynamic = "force-dynamic";

export default async function Admin() {
  return (await isAdmin()) ? <p>Logged in OK</p> : <AdminLogin />;
}
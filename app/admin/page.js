
import { isAdmin } from "../../lib/adminSession";
import AdminLogin from "./AdminLogin";
import Dashboard from "./Dashboard";

export const metadata = {
  title: "Admin | Saree Elegance",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const loggedIn = await isAdmin();

  if (!loggedIn) {
    return <AdminLogin />;
  }

  return <Dashboard />;
}

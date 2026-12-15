import { isAdmin } from "../../lib/adminSession";
import AdminLogin from "./AdminLogin";
import AdminPanel from "./AdminPanel";

export const metadata = { title: "Admin | Saree Elegance" };
export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!(await isAdmin())) return <AdminLogin />;

  return (
    <main className="contact">
      <div className="container">
        <h1>Store Admin</h1>
        <AdminPanel />
      </div>
    </main>
  );
}
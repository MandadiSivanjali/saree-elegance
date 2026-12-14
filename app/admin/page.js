import { redirect } from "next/navigation";
import { auth } from "../../auth";
import requireAdmin from "../../lib/requireAdmin";
import LegacyScripts from "../LegacyScripts";
import AdminPanel from "./AdminPanel";

export const metadata = { title: "Admin | Saree Elegance" };
export const dynamic = "force-dynamic";

export default async function Admin() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (!(await requireAdmin())) redirect("/");

  return (
    <>
      <div id="site-header"></div>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="crumbs"><a href="/">Home</a> / Admin</p>
            <h1>Store <em>Admin</em></h1>
            <p>Manage orders and stock.</p>
          </div>
        </section>

        <section className="contact">
          <div className="container">
            <AdminPanel />
          </div>
        </section>
      </main>

      <div id="site-footer"></div>
      <div id="overlay-root"></div>
      <LegacyScripts page="admin" />
    </>
  );
}
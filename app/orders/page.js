import { redirect } from "next/navigation";
import { auth } from "../../auth";
import getDb from "../../lib/mongodb";
import LegacyScripts from "../LegacyScripts";
import ReturnButton from "./ReturnButton";

export const metadata = { title: "My Orders | Saree Elegance" };
export const dynamic = "force-dynamic";

const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

const when = (d) =>
  new Date(d).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const STATUS = {
  placed: "Order placed",
  paid: "Paid",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default async function Orders() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const db = await getDb();
  const orders = await db
    .collection("orders")
    .find({ userId: session.user.id })
    .sort({ date: -1 })
    .toArray();

  const returns = await db
    .collection("returns")
    .find({ userId: session.user.id }, { projection: { _id: 0 } })
    .toArray();
  const returnStatus = Object.fromEntries(returns.map((r) => [r.orderId, r.status]));

  return (
    <>
      <div id="site-header"></div>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="crumbs"><a href="/">Home</a> / My orders</p>
            <h1>My <em>Orders</em></h1>
            <p>Track everything you've ordered from Saree Elegance.</p>
          </div>
        </section>

        <section className="contact">
          <div className="container narrow">
            {orders.length === 0 ? (
              <div className="orders-empty">
                <h2>No orders yet</h2>
                <p>When you place an order, it will show up here.</p>
                <a href="/collections" className="btn btn-primary">Browse collections</a>
              </div>
            ) : (
              orders.map((order) => {
                const status = order.status || "placed";
                return (
                  <article className="order-card" key={order.orderId}>
                    <div className="order-top">
                      <div>
                        <b>Order {order.orderId}</b>
                        <small>{when(order.date)}</small>
                      </div>
                      <span className={"order-status s-" + status}>
                        {STATUS[status] || status}
                      </span>
                    </div>

                    <ul className="order-items">
                      {order.items.map((item) => (
                        <li key={item.id}>
                          <span>{item.name} × {item.qty}</span>
                          <span>{money(item.price * item.qty)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="order-total">
                      <span>Total</span>
                      <b>{money(order.total)}</b>
                    </div>

                    {order.address && (
                      <p className="order-address">
                        Deliver to: {order.address.name}, {order.address.line1},{" "}
                        {order.address.city}, {order.address.state} - {order.address.pincode}
                      </p>
                    )}

                    {status === "delivered" &&
                      (returnStatus[order.orderId] ? (
                        <p className="order-address">
                          Return {returnStatus[order.orderId]}
                        </p>
                      ) : (
                        <ReturnButton orderId={order.orderId} />
                      ))}
                  </article>
                );
              })
            )}
          </div>
        </section>
      </main>

      <div id="site-footer"></div>
      <div id="overlay-root"></div>
      <LegacyScripts page="orders" />
    </>
  );
}
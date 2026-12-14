import LegacyScripts from "../LegacyScripts";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log In | Saree Elegance" };

export default function Login() {
  return (
    <>
      <div id="site-header"></div>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="crumbs"><a href="/">Home</a> / Log in</p>
            <h1>Welcome <em>back</em></h1>
            <p>Log in to see your orders and check out faster.</p>
          </div>
        </section>

        <section className="contact">
          <div className="container narrow">
            <LoginForm />
          </div>
        </section>
      </main>

      <div id="site-footer"></div>
      <div id="overlay-root"></div>
      <LegacyScripts page="login" />
    </>
  );
}
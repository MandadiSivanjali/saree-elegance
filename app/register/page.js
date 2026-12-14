import LegacyScripts from "../LegacyScripts";
import RegisterForm from "./RegisterForm";

export const metadata = { title: "Create Account | Saree Elegance" };

export default function Register() {
  return (
    <>
      <div id="site-header"></div>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="crumbs"><a href="/">Home</a> / Create account</p>
            <h1>Join <em>Saree Elegance</em></h1>
            <p>Create an account to place orders and track them easily.</p>
          </div>
        </section>

        <section className="contact">
          <div className="container narrow">
            <RegisterForm />
          </div>
        </section>
      </main>

      <div id="site-footer"></div>
      <div id="overlay-root"></div>
      <LegacyScripts page="register" />
    </>
  );
}
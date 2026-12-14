import LegacyScripts from "../LegacyScripts";

export const metadata = {
  title: "Contact Us | Saree Elegance",
  description:
    "Get in touch with Saree Elegance for help choosing a saree, tracking an order, or learning more about our collections.",
};

export const viewport = { themeColor: "#2c0b19" };

export default function Contact() {
  return (
    <>
<div id="site-header"></div>

    <main>
        <section className="page-hero">
            <div className="container">
                <p className="crumbs"><a href="index.html">Home</a> / Contact Us</p>
                <h1>Let's Talk <em>Elegance</em></h1>
                <p>Questions about a saree, an order, or a special occasion? We're here to help.</p>
            </div>
        </section>

        <section className="contact">
            <div className="container contact-grid">
                <aside className="contact-info reveal">
                    <span className="eyebrow">WE'RE HERE FOR YOU</span>
                    <h2>Get in touch.</h2>
                    <p>Whether you need help finding the perfect drape or have a question about your order, our team would love to hear from you.</p>

                    <div className="info-card">
                        <span aria-hidden="true">✉</span>
                        <div><h4>Email us</h4><p>sareeelegance@example.com</p></div>
                    </div>
                    <div className="info-card">
                        <span aria-hidden="true">☎</span>
                        <div><h4>Call or WhatsApp</h4><p>+91 98765 43210</p></div>
                    </div>
                    <div className="info-card">
                        <span aria-hidden="true">⌖</span>
                        <div><h4>Visit us</h4><p>Guntur, Andhra Pradesh, India</p></div>
                    </div>
                    <div className="info-card">
                        <span aria-hidden="true">◷</span>
                        <div><h4>Store hours</h4><p>Monday – Saturday · 10 AM – 8 PM</p></div>
                    </div>
                </aside>

                <form className="contact-form reveal" id="contact-form" noValidate>
                    <span className="eyebrow">SEND US A NOTE</span>
                    <h2>How can we help?</h2>
                    <p className="form-intro">Fill in the details below and we'll get back to you as soon as possible.</p>

                    <div className="field">
                        <label htmlFor="c-name">Full name</label>
                        <input type="text" id="c-name" name="name" placeholder="Enter your full name" autoComplete="name" required />
                        <small className="error" aria-live="polite"></small>
                    </div>
                    <div className="field">
                        <label htmlFor="c-email">Email address</label>
                        <input type="email" id="c-email" name="email" placeholder="you@example.com" autoComplete="email" required />
                        <small className="error" aria-live="polite"></small>
                    </div>
                    <div className="field">
                        <label htmlFor="c-phone">Phone number <span>(optional)</span></label>
                        <input type="tel" id="c-phone" name="phone" placeholder="Your 10-digit mobile number" autoComplete="tel" />
                        <small className="error" aria-live="polite"></small>
                    </div>
                    <div className="field">
                        <label htmlFor="c-message">Your message</label>
                        <textarea id="c-message" name="message" rows="5" placeholder="Tell us what you need help with..." required></textarea>
                        <small className="error" aria-live="polite"></small>
                    </div>

                    <button type="submit" className="btn btn-primary">Send message <span aria-hidden="true">→</span></button>
                    <p className="form-success" id="form-success" hidden role="status">Thank you! Your message has been received. We'll get back to you shortly.</p>
                </form>
            </div>
        </section>

        <section className="faq-section">
            <div className="container narrow">
                <div className="section-head reveal">
                    <span className="eyebrow">A LITTLE HELP</span>
                    <h2>Frequently asked questions</h2>
                </div>
                <details className="faq reveal">
                    <summary>How long does delivery take?</summary>
                    <p>Most orders are delivered within 4–7 working days across India.</p>
                </details>
                <details className="faq reveal">
                    <summary>Can I return a saree?</summary>
                    <p>Yes, unused sarees with tags can be returned within 7 days of delivery.</p>
                </details>
                <details className="faq reveal">
                    <summary>Are your silk sarees authentic?</summary>
                    <p>Yes. We source directly from weavers and our silk sarees are Silk Mark certified.</p>
                </details>
                <details className="faq reveal">
                    <summary>Do you offer Cash on Delivery?</summary>
                    <p>Yes, COD is available on selected pin codes. You can also pay via UPI or card.</p>
                </details>
            </div>
        </section>
    </main>

    <div id="site-footer"></div>
    <div id="overlay-root"></div>
      <LegacyScripts page="contact" />
    </>
  );
}
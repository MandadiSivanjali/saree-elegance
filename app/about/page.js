import LegacyScripts from "../LegacyScripts";

export const metadata = { title: "About Us | Saree Elegance" };

export default function About() {
  return (
    <>
      <style>{`
.about-art {
            position: relative;
            min-height: 440px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .about-art .saree-photo {
            position: absolute;
            width: 58%;
            height: 350px;
            object-fit: cover;
            border-radius: 180px 180px 12px 12px;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .about-art .saree-photo:first-child {
            left: 3%;
            top: 15px;
            z-index: 1;
        }

        .about-art .saree-photo:nth-child(2) {
            right: 3%;
            bottom: 10px;
            z-index: 2;
            border: 7px solid #fff;
        }

        .about-badge {
            position: absolute;
            left: 0;
            bottom: 0;
            z-index: 3;
        }

        @media (max-width: 600px) {
            .about-art {
                min-height: 340px;
            }

            .about-art .saree-photo {
                height: 270px;
                width: 58%;
            }
        }
      `}</style>

<div id="site-header"></div>

    <main>
        <section className="page-hero">
            <div className="container">
                <p className="crumbs"><a href="index.html">Home</a> / About Us</p>
                <h1>About <em>Saree Elegance</em></h1>
                <p>Tradition woven with elegance — the story behind our sarees.</p>
            </div>
        </section>

        <section className="about">
            <div className="container">

                <div className="about-grid">

                    <div className="about-art reveal">
                        <img src="/images/about-saree-1.jpg"
                             alt="Beautiful traditional silk saree"
                             className="saree-photo" />

                        <img src="/images/about-saree-2.jpg"
                             alt="Elegant handloom saree"
                             className="saree-photo" />

                        <div className="about-badge">
                            <strong>100%</strong>
                            <span>Authentic<br />handloom</span>
                        </div>
                    </div>

                    <div className="about-copy reveal">
                        <span className="eyebrow">Our Story</span>
                        <h2>Woven with Love,<br />Delivered with <em>Care</em></h2>

                        <p>
                            Saree Elegance began with a simple love for handloom. We work directly
                            with weaving families across Kanchipuram, Varanasi, Mysore and Pochampally,
                            so every saree you wear carries real craftsmanship — and the weaver is paid fairly for it.
                        </p>

                        <p>
                            From everyday cottons to heirloom bridal silks, each piece is inspected
                            by hand before it leaves our store. Our promise is simple: shopping for
                            sarees should feel easy, trustworthy and joyful.
                        </p>

                        <div className="about-stats">
                            <div><strong><span className="count" data-target="10" data-suffix="k+">0</span></strong><small>Happy customers</small></div>
                            <div><strong><span className="count" data-target="40" data-suffix="+">0</span></strong><small>Partner weavers</small></div>
                            <div><strong><span className="count" data-target="28" data-suffix="">0</span></strong><small>States delivered</small></div>
                        </div>
                    </div>

                </div>

                
                
<div className="pillars">
    <div className="pillar reveal">
        <div className="pillar-animation" id="craft-animation"></div>
        <h3>Authentic Craftsmanship</h3>
        <p>Every saree reflects the beauty of traditional artistry, crafted with care and attention to detail.</p>
    </div>

    <div className="pillar reveal">
        <div className="pillar-animation" id="quality-animation"></div>
        <h3>Quality That Matters</h3>
        <p>We believe every woman deserves sarees made with beautiful fabrics, fine finishes, and lasting quality.</p>
    </div>

    <div className="pillar reveal">
        <div className="pillar-animation" id="prices-animation"></div>
        <h3>Elegance at Fair Prices</h3>
        <p>Discover timeless designs and beautiful sarees at prices that make elegance accessible to everyone.</p>
    </div>

    <div className="pillar reveal">
        <div className="pillar-animation" id="customer-animation"></div>
        <h3>Customer Happiness First</h3>
        <p>Your satisfaction is our priority. We're here to make every shopping experience special and memorable.</p>
    </div>
</div>



                <div className="journey reveal">
                    <h3>From Loom to Your Doorstep</h3>
                    <ol>
                        <li><b>1</b><h5>Sourced</h5><p>Chosen directly from weaver families</p></li>
                        <li><b>2</b><h5>Inspected</h5><p>Hand-checked for quality &amp; finish</p></li>
                        <li><b>3</b><h5>Packed</h5><p>Wrapped with care in protective packaging</p></li>
                        <li><b>4</b><h5>Delivered</h5><p>Shipped across India in 4–7 days</p></li>
                    </ol>
                </div>

                <div className="reviews">
                    <div className="section-head reveal">
                        <span className="eyebrow">Customer Reviews</span>
                        <h2>Loved by Women Across India</h2>
                        <p>Real words from the customers who wear our sarees.</p>
                    </div>

                    <div className="reviews-grid">
                        <div className="rating-card reveal">
                            <div className="big">4.8</div>
                            <div className="stars">★★★★★</div>
                            <small>Based on 1,240 reviews</small>
                            <ul className="bars">
                                <li><span>5★</span><i><b style={{ width: "82%" }}></b></i><em>82%</em></li>
                                <li><span>4★</span><i><b style={{width:"13%"}}></b></i><em>13%</em></li>
                                <li><span>3★</span><i><b style={{width:"3%"}}></b></i><em>3%</em></li>
                                <li><span>2★</span><i><b style={{width:"1%"}}></b></i><em>1%</em></li>
                                <li><span>1★</span><i><b style={{width:"1%"}}></b></i><em>1%</em></li>
                            </ul>
                        </div>

                        <div className="review-list">
                            <article className="review reveal">
                                <div className="rv-top"><span className="avatar" style={{"--c1":"#6e0f2c","--c2":"#c2185b"}}>L</span><div><h5>Lakshmi R.</h5><small>Hyderabad · Verified buyer</small></div></div>
                                <div className="stars">★★★★★</div>
                                <p>“The Kanchipuram silk is stunning. The zari work looks exactly like the photos and it arrived in just 4 days.”</p>
                                <small className="bought">Bought: Kanchipuram Royal Silk</small>
                            </article>

                            <article className="review reveal">
                                <div className="rv-top"><span className="avatar" style={{"--c1":"#0f5c4d","--c2":"#35b59a"}}>P</span><div><h5>Priya S.</h5><small>Vijayawada · Verified buyer</small></div></div>
                                <div className="stars">★★★★★</div>
                                <p>“Soft cotton, lovely colours and so comfortable for daily wear. I have already ordered three more.”</p>
                                <small className="bought">Bought: Soft Handloom Cotton</small>
                            </article>

                            <article className="review reveal">
                                <div className="rv-top"><span className="avatar" style={{"--c1":"#8b0a1a","--c2":"#e11d48"}}>A</span><div><h5>Anusha K.</h5><small>Guntur · Verified buyer</small></div></div>
                                <div className="stars">★★★★★</div>
                                <p>“Bought my sister’s bridal saree here. Everyone in the family loved it. Amazing quality and service!”</p>
                                <small className="bought">Bought: Bridal Kanjeevaram</small>
                            </article>

                            <article className="review reveal">
                                <div className="rv-top"><span className="avatar" style={{"--c1":"#5b2a86","--c2":"#b25fd1"}}>S</span><div><h5>Sravani M.</h5><small>Chennai · Verified buyer</small></div></div>
                                <div className="stars">★★★★☆</div>
                                <p>“Beautiful Banarasi with a rich pallu. The colour was a shade deeper than the photo, but I loved it even more.”</p>
                                <small className="bought">Bought: Banarasi Katan Silk</small>
                            </article>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    </main>

    <div id="site-footer"></div>
    <div id="overlay-root"></div>

      <LegacyScripts page="about" />
    </>
  );
}
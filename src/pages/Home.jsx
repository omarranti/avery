import { useState, useEffect, useRef } from "react";
import "../styles/site.css";

const PROCESS_STEPS = [
  { num: "01", title: "Source", desc: "We find the denim. Pre-loved, post-use — the right weight and wash." },
  { num: "02", title: "Sort & Prepare", desc: "Each batch is sorted and prepared for a second life." },
  { num: "03", title: "Design", desc: "You choose the silhouette and wash. Your piece, your story." },
  { num: "04", title: "Build", desc: "Made to order in LA. By hand." },
  { num: "05", title: "Done", desc: "One of one. Ready for the room." },
];

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const processRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("vis");
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = processRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("process-inview");
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();
  };

  const handleInquiry = (e) => {
    e.preventDefault();
    setInquirySent(true);
  };

  const closeNav = () => setNavOpen(false);

  return (
    <>
      {/* NAV */}
      <nav className={`nav ${navScrolled ? "scrolled" : ""}`} id="mainNav">
        <a href="#home" className="nav-wordmark">
          AVERY STUDIOS
        </a>
        <div className={`nav-links ${navOpen ? "open" : ""}`} id="navLinks">
          <a href="#furniture" onClick={closeNav}>
            Furniture
          </a>
          <a href="#process" onClick={closeNav}>
            Process
          </a>
          <a href="#objects" onClick={closeNav}>
            Objects
          </a>
          <a href="#collaborations" onClick={closeNav}>
            Collaborations
          </a>
          <a href="#about" onClick={closeNav}>
            About
          </a>
          <a href="#inquire" className="inquire-link" onClick={closeNav}>
            Inquire
          </a>
        </div>
        <button
          type="button"
          className="nav-toggle"
          id="navToggle"
          onClick={() => setNavOpen(!navOpen)}
          aria-label={navOpen ? "Close menu" : "Open menu"}
        >
          {navOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-left">
          <p className="hero-eyebrow">Los Angeles — Recycled Denim — Made to Order</p>
          <h1>
            Furniture with a <em>past life.</em>
          </h1>
          <p className="hero-body">
            Recycled denim furniture and one-of-one art objects. Custom made, specially curated. Each piece becomes the center of the room.
          </p>
          <div className="hero-cta">
            <a href="#furniture" className="btn btn-dark">
              View Collection
            </a>
            <a href="#inquire" className="btn btn-outline">
              Request a Piece
            </a>
          </div>
        </div>
        <div className="hero-right">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-chair.png`}
            alt="Denim chair in a sunlit LA interior with terrazzo floors and collected art"
            className="hero-bg-img"
          />
          <div className="hero-image">
            <span className="img-label">Campaign Image</span>
            <span className="img-desc">
              Denim chair in a sunlit LA interior with terrazzo floors and collected art
            </span>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="strip">
        <span className="strip-word">Disco</span>
        <span className="strip-dot" />
        <span className="strip-word">Chic</span>
        <span className="strip-dot" />
        <span className="strip-word">Cool & Sexy</span>
        <span className="strip-dot" />
        <span className="strip-word">One of One</span>
        <span className="strip-dot" />
        <span className="strip-word">Recycled Denim</span>
      </div>

      {/* FURNITURE */}
      <section className="section" id="furniture">
        <div className="section-inner">
          <div className="reveal">
            <p className="section-label">The Furniture</p>
            <h2 className="section-title">
              Every piece has
              <br />
              a past life.
            </h2>
            <p className="section-body">
              Made to order from recycled denim. No two are alike. Choose your silhouette, your wash, your story.
            </p>
          </div>

          <div className="furniture-grid">
            <button type="button" className="furn-card furn-tall reveal" aria-label="View The Chair — Recycled denim, custom wash, made to order">
              <div className="furn-visual furn-visual--img">
                <img src={`${import.meta.env.BASE_URL}images/hero-chair.png`} alt="The Chair in a sunlit interior with terrazzo and marble" />
                <span className="ph-label">Lifestyle</span>
                <span className="ph-desc">
                  Accent chair in a dramatic interior with art deco details and warm light
                </span>
              </div>
              <div className="furn-info">
                <div className="fi-name">The Chair</div>
                <div className="fi-detail">Recycled denim · Custom wash · Made to order</div>
              </div>
            </button>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <button type="button" className="furn-card furn-square reveal reveal-d1" aria-label="View The Loveseat">
                <div className="furn-visual furn-visual--img">
                  <img src={`${import.meta.env.BASE_URL}images/chair-lifestyle.png`} alt="Denim chair with distressed wash in a minimalist interior" />
                  <span className="ph-label">Lifestyle</span>
                  <span className="ph-desc">Denim chair in a minimalist interior with warm light</span>
                </div>
                <div className="furn-info">
                  <div className="fi-name">The Loveseat</div>
                  <div className="fi-detail">Recycled denim · Conversation piece</div>
                </div>
              </button>
              <button type="button" className="furn-card furn-square reveal reveal-d2" aria-label="View The Ottoman">
                <div className="furn-visual bg-terra">
                  <span className="ph-label">Lifestyle</span>
                  <span className="ph-desc">Ottoman anchoring a collected room with layered textiles</span>
                </div>
                <div className="furn-info">
                  <div className="fi-name">The Ottoman</div>
                  <div className="fi-detail">Recycled denim · The finishing touch</div>
                </div>
              </button>
            </div>
          </div>

          <div className="furniture-row-2">
            <button type="button" className="furn-card furn-wide reveal" aria-label="View The Sofa">
              <div className="furn-visual bg-ink">
                <span className="ph-label">Editorial</span>
                <span className="ph-desc">Full sofa in moody evening light</span>
              </div>
              <div className="furn-info">
                <div className="fi-name">The Sofa</div>
                <div className="fi-detail">Recycled denim · The centerpiece</div>
              </div>
            </button>
            <button type="button" className="furn-card furn-wide reveal reveal-d1" aria-label="View The Rug">
              <div className="furn-visual bg-fuchsia">
                <span className="ph-label">Detail</span>
                <span className="ph-desc">Woven denim rug with tonal variations</span>
              </div>
              <div className="furn-info">
                <div className="fi-name">The Rug</div>
                <div className="fi-detail">Recycled denim · Woven textile</div>
              </div>
            </button>
            <button type="button" className="furn-card furn-wide reveal reveal-d2" aria-label="View The Collection">
              <div
                className="furn-visual bg-green"
                style={{
                  background: "linear-gradient(135deg, var(--green), var(--navy))",
                }}
              >
                <span className="ph-label">Lifestyle</span>
                <span className="ph-desc">Full room vignette with multiple pieces styled together</span>
              </div>
              <div className="furn-info">
                <div className="fi-name">The Collection</div>
                <div className="fi-detail">Custom curation · Designed for your space</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* MATERIAL BAND */}
      <section className="material-band">
        <blockquote className="reveal">
          &ldquo;Every chair has a <span>past life</span>. Every denim wash tells a different story. Nothing is mass produced — you can&rsquo;t find this anywhere else.&rdquo;
        </blockquote>
        <div className="material-facts reveal reveal-d1">
          <div className="mat-fact">
            <div className="mat-val">100%</div>
            <div className="mat-key">Recycled Denim</div>
          </div>
          <div className="mat-fact">
            <div className="mat-val">1 / 1</div>
            <div className="mat-key">Every Piece</div>
          </div>
          <div className="mat-fact">
            <div className="mat-val">Custom</div>
            <div className="mat-key">Made to Order</div>
          </div>
          <div className="mat-fact">
            <div className="mat-val">LA</div>
            <div className="mat-key">Designed & Made</div>
          </div>
        </div>
      </section>

      {/* PROCESS — From material to furniture */}
      <section className="process-section section" id="process" ref={processRef}>
        <div className="section-inner">
          <div className="reveal">
            <p className="section-label">The Process</p>
            <h2 className="section-title">
              From material
              <br />
              to furniture.
            </h2>
            <p className="section-body">
              How recycled denim becomes a one-of-one piece. No rush. No waste. Just the right steps.
            </p>
          </div>

          <div className="process-flow">
            <div className="process-line" aria-hidden="true" />
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.num}
                className="process-step"
                style={{ animationDelay: `${0.6 + i * 0.2}s` }}
              >
                <div className="process-step__node">
                  <span className="process-step__num">{step.num}</span>
                </div>
                <div className="process-step__content">
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="process-cta reveal">
            <a href="#inquire" className="btn btn-dark">
              Request a Piece
            </a>
          </div>
        </div>
      </section>

      {/* OBJECTS */}
      <section className="section" id="objects">
        <div className="section-inner">
          <div className="reveal">
            <p className="section-label">Home Objects</p>
            <h2 className="section-title">
              When they&rsquo;re gone,
              <br />
              they&rsquo;re gone.
            </h2>
            <p className="section-body">
              One-of-one sculptures, pots, and candles from our artist collaborations. Not mass produced. Not accessible to everyone.
            </p>
          </div>
        </div>

        <div className="objects-scroll">
          <button type="button" className="obj-card reveal" aria-label="View Large Scale Pot — Ceramic, artist collaboration">
            <div className="obj-visual obj-visual--img">
              <img src={`${import.meta.env.BASE_URL}images/ceramic-jar.png`} alt="Large ceramic jar on wooden pedestal against forest green wall" />
              <span className="ph-label">Object</span>
              <span className="ph-desc">Large ceramic pot on wooden pedestal, gallery light</span>
            </div>
            <div className="obj-meta">
              <h4>Large Scale Pot</h4>
              <p>Ceramic — Artist collaboration</p>
              <span className="obj-tag">One of One</span>
            </div>
          </button>
          <button type="button" className="obj-card reveal reveal-d1" aria-label="View Sculpture — Mixed media, limited">
            <div className="obj-visual bg-navy">
              <span className="ph-label">Object</span>
              <span className="ph-desc">Sculptural form against dark wall, dramatic shadows</span>
            </div>
            <div className="obj-meta">
              <h4>Sculpture</h4>
              <p>Mixed media — Limited</p>
              <span className="obj-tag">One of One</span>
            </div>
          </button>
          <button type="button" className="obj-card reveal reveal-d2" aria-label="View Large Scale Candle — Hand-poured, sculptural form">
            <div className="obj-visual bg-fuchsia">
              <span className="ph-label">Object</span>
              <span className="ph-desc">Large sculptural candle, warm ambient glow, earthy surface</span>
            </div>
            <div className="obj-meta">
              <h4>Large Scale Candle</h4>
              <p>Hand-poured — Sculptural form</p>
              <span className="obj-tag">One of One</span>
            </div>
          </button>
          <button type="button" className="obj-card reveal reveal-d3" aria-label="View Vessel — Ceramic, artist collaboration">
            <div className="obj-visual bg-green">
              <span className="ph-label">Object</span>
              <span className="ph-desc">Ceramic vessel in styled vignette with earth tones</span>
            </div>
            <div className="obj-meta">
              <h4>Vessel</h4>
              <p>Ceramic — Artist collaboration</p>
              <span className="obj-tag">One of One</span>
            </div>
          </button>
          <button type="button" className="obj-card" aria-label="View Object — Studio piece, limited">
            <div className="obj-visual bg-ink">
              <span className="ph-label">Object</span>
              <span className="ph-desc">Abstract form, handmade finish, side lighting</span>
            </div>
            <div className="obj-meta">
              <h4>Object</h4>
              <p>Studio piece — Limited</p>
              <span className="obj-tag">One of One</span>
            </div>
          </button>
        </div>
      </section>

      <hr className="divider" />

      {/* COLLABORATIONS */}
      <section id="collaborations">
        <div className="collab-grid">
          <div className="collab-image bg-fuchsia">
            <span className="ph-label">Editorial</span>
            <span className="ph-desc">
              Artist working in studio surrounded by ceramic pieces in progress, natural light
            </span>
          </div>
          <div className="collab-text reveal">
            <p className="section-label">Collaborations</p>
            <h3>
              Art made with
              <br />
              <em>real hands.</em>
            </h3>
            <p>
              Every object in the collection comes from a real artist in a real studio. These aren&rsquo;t production runs — they&rsquo;re conversations between materials and makers. Each collaboration brings a new voice, a new texture, a new reason to look twice.
            </p>
            <a href="#inquire" className="btn btn-dark">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-inner">
          <div className="about-inner">
            <div className="about-text reveal">
              <p className="section-label">The Brand</p>
              <h2 className="section-title">
                This isn&rsquo;t decor.
                <br />
                It&rsquo;s identity.
              </h2>
              <p>
                Avery Studios is a Los Angeles-based home and art brand. We make furniture from recycled denim and collaborate with artists on objects you won&rsquo;t find anywhere else.
              </p>
              <p>
                Every piece is one-of-one, made to order, and built to become the center of the room. Founded by Avery Turner — born from a love of denim, a passion for design, and a belief that your space should be as bold as you are.
              </p>
              <a
                href="#inquire"
                className="btn btn-outline"
                style={{
                  color: "var(--cream)",
                  borderColor: "rgba(250,247,242,0.2)",
                  marginTop: "16px",
                }}
              >
                Inquire
              </a>
            </div>
            <div className="about-words reveal reveal-d2">
              <div className="brand-word">Disco</div>
              <div className="brand-word">Chic</div>
              <div className="brand-word">Sexy</div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNUP */}
      <section className="section signup-section">
        <div className="reveal">
          <p className="signup-hed">Be first to know.</p>
          <form className="signup-form" onSubmit={handleSignup}>
            <input type="email" placeholder="Your email" aria-label="Email address" required />
            <button type="submit">Join the List</button>
          </form>
          <p className="signup-note">Early access to new pieces and collaborations.</p>
        </div>
      </section>

      {/* INQUIRY */}
      <section className="section" id="inquire">
        <div className="inquiry-section">
          {inquirySent ? (
            <div className="reveal vis">
              <p className="section-label">Thank you</p>
              <h2 className="section-title">We got it.</h2>
              <p className="section-body">We&rsquo;ll be in touch soon.</p>
            </div>
          ) : (
            <>
              <div className="reveal">
                <p className="section-label">Contact</p>
                <h2 className="section-title">Request a Piece</h2>
                <p className="section-body">
                  Custom orders, press, hospitality projects, or anything else.
                </p>
              </div>

              <form className="reveal reveal-d1" onSubmit={handleInquiry}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="inq-name">Name</label>
                    <input id="inq-name" type="text" placeholder="Full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inq-email">Email</label>
                    <input id="inq-email" type="email" placeholder="your@email.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="inq-interest">Interest</label>
                  <select id="inq-interest" required>
                    <option value="">Select…</option>
                    <option value="custom-furniture">Custom Furniture</option>
                    <option value="art-objects">Art Objects</option>
                    <option value="hospitality">Hospitality / Trade</option>
                    <option value="press">Press</option>
                    <option value="general">General</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="inq-message">Message</label>
                  <textarea
                    id="inq-message"
                    placeholder="Tell us about your space, your vision, what draws you in…"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-green form-submit">
                  Send Inquiry
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <div className="footer-wordmark">AVERY STUDIOS</div>
            <p className="footer-desc">
              Recycled denim furniture and one-of-one art objects. Custom. Curated. Los Angeles.
            </p>
          </div>
          <div className="footer-links">
            <a href="#furniture">Furniture</a>
            <a href="#process">Process</a>
            <a href="#objects">Objects</a>
            <a href="#collaborations">Collaborations</a>
            <a href="#about">About</a>
            <a href="#inquire">Inquire</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2026 Avery Studios. All rights reserved.</span>
          <span className="footer-copy">Los Angeles, CA</span>
        </div>
      </footer>
    </>
  );
}

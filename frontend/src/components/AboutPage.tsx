import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <h1 className="about-title">About Jimmy&apos;s Diner</h1>
        <p className="about-subtitle">
          Serving classic comfort food, cold pours, and neighborhood warmth
          since 1998.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-heading">Our Story</h2>
        <p className="about-text">
          What started as a cozy corner counter with a flat-top grill and a
          single brick oven has grown into town&apos;s favorite spot for late
          lunches, Friday nights, and everything in between. Every burger is
          pressed to order from fresh beef, every pizza is hand-stretched with
          slow-simmered sauce, and every pint is poured ice cold.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-heading">What We&apos;re Known For</h2>
        <div className="about-highlights">
          <div className="about-card">
            <span className="about-card-icon" aria-hidden="true">
              🍔
            </span>
            <h3 className="about-card-title">Sizzling Burgers</h3>
            <p className="about-card-text">
              Juicy, seared beef patties with melted cheese and crisp greens on
              toasted brioche.
            </p>
          </div>
          <div className="about-card">
            <span className="about-card-icon" aria-hidden="true">
              🍕
            </span>
            <h3 className="about-card-title">Stone-Baked Pizza</h3>
            <p className="about-card-text">
              Bubbly crust topped with pepperoni, mushrooms, mozzarella, and
              roasted garlic.
            </p>
          </div>
          <div className="about-card">
            <span className="about-card-icon" aria-hidden="true">
              🍺
            </span>
            <h3 className="about-card-title">Cold Craft Beer</h3>
            <p className="about-card-text">
              Crisp, small-batch brews crafted from quality grain, hops, yeast,
              and pure water.
            </p>
          </div>
        </div>
      </section>

      <section className="about-section about-info-grid">
        <div className="about-info-block">
          <h2 className="about-heading">Hours</h2>
          <ul className="about-hours-list">
            <li>
              <span>Mon – Thu</span>
              <span>11:00 AM – 10:00 PM</span>
            </li>
            <li>
              <span>Fri – Sat</span>
              <span>11:00 AM – 11:30 PM</span>
            </li>
            <li>
              <span>Sunday</span>
              <span>12:00 PM – 9:00 PM</span>
            </li>
          </ul>
        </div>

        <div className="about-info-block">
          <h2 className="about-heading">Visit Us</h2>
          <p className="about-text">
            142 Oak Street, Downtown
            <br />
            Walk-ins welcome &bull; Pickup ready in 15–20 mins
          </p>
          <p className="about-contact">(555) 234-8910</p>
        </div>
      </section>

      <div className="about-cta">
        <Link to="/" className="about-menu-btn">
          Browse the Menu
        </Link>
      </div>
    </main>
  );
}

import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="about-page">
      <h1 className="about-title">About Jimmy&apos;s Diner</h1>
      <p className="about-lead">
        Serving handcrafted burgers, stone-baked pizzas, and ice-cold beer since
        1998.
      </p>

      <section className="about-section">
        <h2 className="about-heading">Our Story</h2>
        <p className="about-text">
          What started as a cozy corner counter with a flat-top grill and a
          single brick oven has grown into town&apos;s favorite spot for quick
          lunches, late dinners, and everything in between. Every burger is
          pressed to order from fresh beef, every pizza is hand-stretched, and
          every pint is poured cold.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-heading">Hours &amp; Location</h2>
        <p className="about-text">
          Mon – Thu: 11:00 AM – 10:00 PM
          <br />
          Fri – Sat: 11:00 AM – 11:30 PM
          <br />
          Sunday: 12:00 PM – 9:00 PM
        </p>
        <p className="about-text">
          142 Oak Street, Downtown &bull; (555) 234-8910
        </p>
      </section>

      <Link to="/" className="about-link">
        &larr; Back to the menu
      </Link>
    </main>
  );
}

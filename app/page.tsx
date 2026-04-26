import Link from 'next/link';

const featureCards = [
  {
    icon: '⚡',
    title: 'Fast Processing',
    copy: 'Automated workflows ensure your requests are routed to the right department instantly for rapid resolution.',
  },
  {
    icon: '🛡',
    title: 'Institutional Trust',
    copy: 'Secure identification and transparent tracking provide a dependable channel for government transactions.',
  },
  {
    icon: '✨',
    title: 'AI-Enhanced Insights',
    copy: 'Smart prioritization and insight generation help officials address the most critical community needs first.',
  },
];

const serviceCards = [
  {
    image: 'barangay-clearance',
    title: 'Barangay Clearance',
    copy: 'Request official clearance for employment or business.',
  },
  {
    image: 'resident-id',
    title: 'Resident ID',
    copy: 'Apply for your digital and physical community identification.',
  },
  {
    image: 'business-permit',
    title: 'Business Permit',
    copy: 'Streamlined applications for local micro and small enterprises.',
  },
  {
    image: 'health-services',
    title: 'Health Services',
    copy: 'Book appointments at your local health center online.',
  },
];

export default function HomePage() {
  return (
    <div className="web-landing-page">
      <header className="web-landing-header">
        <Link href="/" className="web-brand">
          LingkodBayan
        </Link>
        <div className="web-header-center">ADMIN</div>
        <Link href="/login" className="web-header-link">
          Login
        </Link>
      </header>

      <main>
        <section className="web-hero">
          <div className="web-hero-copy">
            <h1>
              Walang pila,
              <br />
              walang hintayan
              <span>serbisyo’y</span>
              <span>mabilis para sa</span>
              <span>bayan</span>
            </h1>
            <p>
              Empowering communities through digital governance. Submit requests, report concerns, and access essential services with institutional trust.
            </p>
            <div className="web-hero-actions">
              <Link href="/register" className="web-hero-primary">
                Register Now
              </Link>
              <Link href="/login" className="web-hero-secondary">
                Log in
              </Link>
            </div>
          </div>

          <div className="web-hero-visual" aria-hidden="true">
            <div className="web-hero-dashboard">
              <div className="web-dashboard-top">Community</div>
              <div className="web-dashboard-body">
                <div className="web-dashboard-list">
                  <span>Request Queue</span>
                  <span>Residents</span>
                  <span>Complaints</span>
                  <span>Reports</span>
                  <span>Services</span>
                </div>
                <div className="web-dashboard-ring">
                  <span>3.8%</span>
                </div>
              </div>
              <div className="web-dashboard-footer">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </section>

        <section className="web-section web-why">
          <h2>Why use LingkodBayan?</h2>
          <p>Designed for administrative oversight and community accessibility, ensuring every resident is heard.</p>
          <div className="web-feature-grid">
            {featureCards.map((card) => (
              <article key={card.title} className="web-feature-card">
                <div className="web-feature-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="web-section web-services">
          <div className="web-section-head">
            <div>
              <h2>Featured Services</h2>
              <p>Access essential barangay documents and services digitally.</p>
            </div>
            <Link href="/services" className="web-view-all">
              View All Services →
            </Link>
          </div>

          <div className="web-service-grid">
            {serviceCards.map((card) => (
              <Link key={card.title} href="/request-document" className="web-service-card">
                <div className={`web-service-image ${card.image}`} />
                <div className="web-service-copy">
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

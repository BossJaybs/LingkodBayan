import Link from 'next/link';

const requests = [
  { id: '#REQ-2024-0891', service: 'Barangay Clearance', date: 'Oct 24, 2024', status: 'Ready for Pickup' },
  { id: '#REQ-2024-0895', service: 'Community Tax Certificate', date: 'Oct 25, 2024', status: 'Processing' },
  { id: '#REQ-2024-0902', service: 'Business Permit Renewal', date: 'Oct 27, 2024', status: 'Pending' },
  { id: '#REQ-2024-0903', service: 'Certificate of Residency', date: 'Oct 29, 2024', status: 'Completed' },
];

const news = [
  {
    title: 'Barangay-Wide Booster Vaccination Drive Starts Monday',
    category: 'HEALTH',
    color: 'green',
  },
  {
    title: 'Scheduled Road Maintenance: Rizal Avenue',
    category: 'INFRASTRUCTURE',
    color: 'blue',
  },
  {
    title: 'Quarterly General Assembly and Town Hall Meeting',
    category: 'EVENTS',
    color: 'amber',
  },
  {
    title: 'Urgent: Power Interruption in District 4',
    category: 'NOTICE',
    color: 'red',
  },
];

export default function UserDashboardPage() {
  return (
    <div className="user-dashboard-page">
      <header className="user-dashboard-header">
        <Link href="/" className="user-dashboard-brand">
          LingkodBayan
        </Link>
        <nav className="user-dashboard-nav" aria-label="Primary navigation">
          <Link href="/user/dashboard" className="active">
            Home
          </Link>
          <Link href="/services">Services</Link>
          <Link href="/requests">Track Request</Link>
          <Link href="/news">News</Link>
        </nav>
        <div className="user-dashboard-userbar">
          <button type="button" className="user-dashboard-icon-button" aria-label="Notifications">
            🔔
          </button>
          <div className="user-dashboard-userchip">
            <span className="user-dashboard-avatar">JM</span>
            <div>
              <strong>Jaybee Maranan</strong>
              <span>VERIFIED CITIZEN</span>
            </div>
          </div>
        </div>
      </header>

      <main className="user-dashboard-content">
        <section className="user-dashboard-hero">
          <div>
            <h1>Magandang araw, Jaybee!</h1>
            <p>Here is what is happening in your community today.</p>
          </div>
          <div className="user-dashboard-actions">
            <Link href="/request-document" className="user-action primary">
              + New Request
            </Link>
            <Link href="/complaints" className="user-action secondary">
              Report Issue
            </Link>
          </div>
        </section>

        <section className="user-metrics">
          <article className="user-metric-card blue">
            <div>
              <div className="user-metric-label">ACTIVE REQUESTS</div>
              <div className="user-metric-value">02</div>
            </div>
          </article>
          <article className="user-metric-card green">
            <div>
              <div className="user-metric-label">VERIFIED STATUS</div>
              <div className="user-metric-value success">Verified</div>
            </div>
          </article>
          <article className="user-metric-card amber">
            <div>
              <div className="user-metric-label">NEW ALERTS</div>
              <div className="user-metric-value">05</div>
            </div>
          </article>
        </section>

        <section className="user-dashboard-grid">
          <article className="user-card user-tracking-card">
            <div className="user-card-header">
              <h2>Document Tracking</h2>
              <span className="user-ref-badge">REF: LB-2024-8812</span>
            </div>

            <div className="user-tracking-summary">
              <div>
                <h3>Barangay Clearance</h3>
                <p>Submitted on Oct 24, 2024 • 09:15 AM</p>
              </div>
              <span className="user-status-badge amber">IN PROGRESS</span>
            </div>

            <div className="user-stepper">
              <div className="done"><span>✓</span><label>Submitted</label><small>Oct 24</small></div>
              <div className="done"><span>✓</span><label>Verified</label><small>Oct 25</small></div>
              <div className="active"><span>⌛</span><label>Processing</label><small>In Progress</small></div>
              <div className="pending"><span>↓</span><label>Ready</label><small>Est. Oct 28</small></div>
            </div>

            <Link href="/requests" className="user-card-link">
              View All Tracking History
            </Link>
          </article>

          <aside className="user-side-stack">
            <article className="user-suggestion-card purple">
              <div className="user-section-chip">✨ Smart Suggestion</div>
              <p>
                Based on your location, there&apos;s a scheduled <strong>Water Service Maintenance</strong> in your area tomorrow, Oct 27, from 1:00 PM to 5:00 PM.
              </p>
              <Link href="/news" className="user-text-link">Remind me →</Link>
            </article>

            <article className="user-card user-notifications-card">
              <h2>Recent Notifications</h2>
              <div className="user-notification-list">
                <div><span className="dot blue" /> Property Tax Update<span>System-wide updates on assessment methods.</span><small>2 hours ago</small></div>
                <div><span className="dot red" /> Traffic Advisory<span>Heavy congestion expected at Main Ave.</span><small>5 hours ago</small></div>
              </div>
              <Link href="/news" className="user-card-link">See All Notifications</Link>
            </article>
          </aside>
        </section>

        <section className="user-quick-services">
          <Link href="/request-document" className="user-mini-card">
            <div>📄</div><h3>Request Document</h3><p>Get permits, clearances, and IDs online.</p>
          </Link>
          <Link href="/complaints" className="user-mini-card">
            <div>📢</div><h3>File Complaint</h3><p>Report community issues or concerns.</p>
          </Link>
          <Link href="/news" className="user-mini-card">
            <div>📅</div><h3>Upcoming Events</h3><p>Stay updated with town hall and festivities.</p>
          </Link>
        </section>

        <Link href="/news" className="user-featured-event">
          <div className="event-chip">FEATURED EVENT</div>
          <h2>Annual Barangay Assembly & Digital Literacy Workshop</h2>
          <p>Apr 24, 2026 • Community Center</p>
        </Link>

        <footer className="user-dashboard-footer">
          <div>
            <h3>LingkodBayan</h3>
            <p>Empowering communities through efficient digital governance, connecting citizens to services with transparency and speed.</p>
          </div>
          <div className="user-footer-links">
            <div>
              <h4>Quick Links</h4>
              <Link href="/">Home</Link>
              <Link href="/services">Services</Link>
              <Link href="/news">News</Link>
            </div>
            <div>
              <h4>Support</h4>
              <Link href="/requests">Track Request</Link>
              <Link href="/login">Login</Link>
            </div>
          </div>
        </footer>
      </main>

      <nav className="user-bottom-nav" aria-label="User navigation">
        <Link href="/user/dashboard" className="active">⌂</Link>
        <Link href="/services">⚙</Link>
        <Link href="/requests">✓</Link>
        <Link href="/news">📰</Link>
      </nav>
    </div>
  );
}
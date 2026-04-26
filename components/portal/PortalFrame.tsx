import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/requests', label: 'Track' },
  { href: '/news', label: 'News' },
];

export function PortalFrame({
  title,
  subtitle,
  children,
  compact,
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="portal-page">
      <header className="portal-topbar">
        <div className="portal-brand">LingkodBayan</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span aria-hidden="true" style={{ color: '#6f778b', fontSize: 22 }}>🔔</span>
          <div className="portal-avatar" aria-label="User avatar">👤</div>
        </div>
      </header>

      <main className="portal-container">
        {title ? (
          <section style={{ marginBottom: 18 }}>
            <h1 className="section-title" style={{ marginBottom: 6, fontSize: compact ? '2rem' : '2.35rem' }}>{title}</h1>
            {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
          </section>
        ) : null}
        {children}
      </main>

      <nav className="bottom-nav" aria-label="Primary">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className={item.href === '/' ? 'active' : ''}>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

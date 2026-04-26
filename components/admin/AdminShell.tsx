import Link from 'next/link';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/walk-in-requests', label: 'Walk-in Requests' },
  { href: '/admin/digital-requests', label: 'Digital Requests' },
  { href: '/admin/residents', label: 'Residents' },
  { href: '/admin/requests', label: 'Request List' },
  { href: '/admin/reports', label: 'Reports' },
  { href: '/admin/complaints', label: 'Complaints List' },
  { href: '/admin/settings', label: 'Settings' },
  { href: '/admin/certificate-preview', label: 'Certificate Preview' },
];

export function AdminShell({
  title,
  subtitle,
  action,
  children,
  activePath,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  activePath: string;
}) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <div className="admin-logo">LingkodBayan</div>
          <div className="admin-logo-sub">Management System</div>
        </div>

        <nav className="admin-nav" aria-label="Primary admin navigation">
          {navItems.map((item) => {
            const active = activePath === item.href;
            return (
              <Link key={item.href} href={item.href} className={`admin-nav-item${active ? ' active' : ''}`}>
                <span className="admin-nav-icon" aria-hidden="true">■</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <button className="admin-logout">Logout</button>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1 className="admin-title">{title}</h1>
            {subtitle ? <p className="admin-subtitle">{subtitle}</p> : null}
          </div>
          <div className="admin-topbar-actions">
            <span className="admin-pill">4</span>
            <div className="admin-user">
              <div className="admin-user-avatar">A</div>
              <div>
                <div className="admin-user-name">Hello, Admin</div>
                <div className="admin-user-role">Super Admin</div>
              </div>
            </div>
            {action}
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}

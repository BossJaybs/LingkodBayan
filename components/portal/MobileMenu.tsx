import Link from 'next/link';
import { Icon } from '@/components/portal/Icon';

const items = [
  { href: '/login', label: 'Login' },
  { href: '/register', label: 'Signup' },
  { href: '/', label: 'Home', active: true },
  { href: '/news', label: 'News' },
  { href: '/requests', label: 'Track Request' },
  { href: '/services', label: 'Services' },
];

export function MobileMenuOverlay({
  onClose,
  activeHref = '/',
}: {
  onClose?: () => void;
  activeHref?: string;
}) {
  return (
    <div className="mobile-menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="mobile-menu-panel">
        <div className="mobile-menu-top">
          <div className="mobile-menu-brand">LingkodBayan</div>
          {onClose ? (
            <button type="button" className="mobile-menu-close" onClick={onClose} aria-label="Close menu">
              <Icon name="close" />
            </button>
          ) : (
            <Link className="mobile-menu-close" href="/" aria-label="Close menu">
              <Icon name="close" />
            </Link>
          )}
          <div className="mobile-menu-hamburger" aria-hidden="true">
            <Icon name="menu" />
          </div>
        </div>

        <nav className="mobile-menu-links">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className={`mobile-menu-link${activeHref === item.href ? ' active' : ''}`} onClick={onClose}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

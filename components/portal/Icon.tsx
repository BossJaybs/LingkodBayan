export function Icon({ name }: { name: 'user' | 'lock' | 'send' | 'menu' | 'search' | 'home' | 'news' | 'track' | 'services' | 'close' | 'settings' | 'check' | 'bell' | 'arrowRight' | 'arrowLeft' | 'plus' }) {
  const common = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  switch (name) {
    case 'user':
      return (
        <svg {...common} aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="7" r="4" /></svg>
      );
    case 'lock':
      return (
        <svg {...common} aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
      );
    case 'send':
      return (
        <svg {...common} aria-hidden="true"><path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2Z" /></svg>
      );
    case 'menu':
      return (
        <svg {...common} aria-hidden="true"><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></svg>
      );
    case 'search':
      return (
        <svg {...common} aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
      );
    case 'home':
      return (
        <svg {...common} aria-hidden="true"><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /></svg>
      );
    case 'news':
      return (
        <svg {...common} aria-hidden="true"><path d="M4 6h16v12H4z" /><path d="M8 10h8" /><path d="M8 14h5" /></svg>
      );
    case 'track':
      return (
        <svg {...common} aria-hidden="true"><path d="M12 1v4" /><path d="M12 19v4" /><path d="M4.2 4.2 7 7" /><path d="m17 17 2.8 2.8" /><circle cx="12" cy="12" r="5" /></svg>
      );
    case 'services':
      return (
        <svg {...common} aria-hidden="true"><path d="M4 6h6v6H4z" /><path d="M14 6h6v6h-6z" /><path d="M4 14h6v6H4z" /><path d="M14 14h6v6h-6z" /></svg>
      );
    case 'close':
      return (
        <svg {...common} aria-hidden="true"><path d="M6 6l12 12" /><path d="M18 6 6 18" /></svg>
      );
    case 'settings':
      return (
        <svg {...common} aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.5 2.6a2 2 0 0 1-2.4.8l-.2-.1a1.7 1.7 0 0 0-2 .4l-.1.1a2 2 0 0 1-2.8 0l-.1-.1a1.7 1.7 0 0 0-2-.4l-.2.1a2 2 0 0 1-2.4-.8L2.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9l-.1-.2a2 2 0 0 1 0-2.6l.1-.2a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.5-2.6a2 2 0 0 1 2.4-.8l.2.1a1.7 1.7 0 0 0 2-.4l.1-.1a2 2 0 0 1 2.8 0l.1.1a1.7 1.7 0 0 0 2 .4l.2-.1a2 2 0 0 1 2.4.8L21.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9l.1.2a2 2 0 0 1 0 2.6z" /></svg>
      );
    case 'check':
      return (
        <svg {...common} aria-hidden="true"><path d="m20 6-11 11-5-5" /></svg>
      );
    case 'bell':
      return (
        <svg {...common} aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>
      );
    case 'arrowRight':
      return (
        <svg {...common} aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      );
    case 'arrowLeft':
      return (
        <svg {...common} aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      );
    case 'plus':
      return (
        <svg {...common} aria-hidden="true"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
      );
    default:
      return null;
  }
}

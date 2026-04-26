export function AdminStatCard({ label, value, note, tone = 'green' }: { label: string; value: string; note: string; tone?: 'green' | 'blue' | 'amber' | 'red' }) {
  const toneMap = {
    green: '#2faf4d',
    blue: '#3f83f8',
    amber: '#f59e0b',
    red: '#ef4444',
  } as const;

  return (
    <article className="admin-stat-card" style={{ borderLeft: `5px solid ${toneMap[tone]}` }}>
      <div className="admin-stat-label">{label}</div>
      <div className="admin-stat-value">{value}</div>
      <div className="admin-stat-note">{note}</div>
    </article>
  );
}

export function AdminSection({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="admin-section">
      <header className="admin-section-header">
        <div>
          <h2 className="admin-section-title">{title}</h2>
          {subtitle ? <p className="admin-section-subtitle">{subtitle}</p> : null}
        </div>
      </header>
      {children}
    </section>
  );
}

export function AdminMetric({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="admin-metric" style={{ borderTop: `4px solid ${accent}` }}>
      <div className="admin-metric-label">{label}</div>
      <div className="admin-metric-value">{value}</div>
    </div>
  );
}

export function AdminBadge({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'blue' | 'amber' | 'red' }) {
  return <span className={`admin-badge ${tone}`}>{children}</span>;
}

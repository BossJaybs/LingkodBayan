export function StatCard({ title, value, note, accent }: { title: string; value: string; note: string; accent: string }) {
  return (
    <article className="stat-card" style={{ borderLeft: `5px solid ${accent}` }}>
      <div style={{ color: '#6f778b', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>{title}</div>
      <div className="count">{value}</div>
      <div style={{ color: '#6f778b', fontSize: 13, lineHeight: 1.4 }}>{note}</div>
    </article>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h2 className="panel-title" style={{ fontSize: 22, marginBottom: 4 }}>{title}</h2>
      {subtitle ? <p className="section-subtitle" style={{ fontSize: 14 }}>{subtitle}</p> : null}
    </header>
  );
}

export function ServiceCard({ title, copy, tone }: { title: string; copy: string; tone: 'blue' | 'green' | 'orange' | 'violet' | 'red' }) {
  const accentMap = {
    blue: '#3f83f8',
    green: '#2faf4d',
    orange: '#f59e0b',
    violet: '#a855f7',
    red: '#ef4444',
  } as const;

  return (
    <article className="portal-card" style={{ padding: 18, borderLeft: `4px solid ${accentMap[tone]}` }}>
      <div style={{ width: 42, height: 42, borderRadius: 14, background: `${accentMap[tone]}18`, color: accentMap[tone], display: 'grid', placeItems: 'center', fontWeight: 800, marginBottom: 12 }}>+</div>
      <h3 className="panel-title" style={{ fontSize: 18, marginBottom: 8 }}>{title}</h3>
      <p className="section-subtitle" style={{ fontSize: 13 }}>{copy}</p>
      <div style={{ marginTop: 14, color: '#2faf4d', fontWeight: 800 }}>Request Now</div>
    </article>
  );
}

export function NewsCard({ category, date, title, copy, tone }: { category: string; date: string; title: string; copy: string; tone: 'blue' | 'green' | 'orange' | 'violet' | 'red' }) {
  const accentMap = {
    blue: '#3f83f8',
    green: '#2faf4d',
    orange: '#f59e0b',
    violet: '#a855f7',
    red: '#ef4444',
  } as const;

  return (
    <article className="news-card" style={{ borderLeft: `4px solid ${accentMap[tone]}` }}>
      <div className="news-image">
        <span style={{ fontSize: 18 }}>Featured {category}</span>
      </div>
      <div className="news-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span className="badge badge-success" style={{ background: `${accentMap[tone]}18`, color: accentMap[tone] }}>{category}</span>
          <span className="section-subtitle" style={{ fontSize: 13 }}>{date}</span>
        </div>
        <h3 className="panel-title" style={{ fontSize: 20, marginBottom: 10, lineHeight: 1.2 }}>{title}</h3>
        <p className="section-subtitle" style={{ fontSize: 14 }}>{copy}</p>
        <div style={{ marginTop: 14, color: '#2440ad', fontWeight: 800 }}>Read More</div>
      </div>
    </article>
  );
}

"use client";

import { PortalFrame } from '@/components/portal/PortalFrame';
import { NewsCard } from '@/components/portal/PortalCards';
import { useMemo, useState } from 'react';

const newsItems = [
  { category: 'Health', date: 'Apr 24, 2026', title: 'Barangay-Wide Booster Vaccination Drive Starts Monday', copy: 'The local health department has announced a comprehensive vaccination drive for eligible residents.', tone: 'green' as const },
  { category: 'Infrastructure', date: 'Mar 22, 2026', title: 'Scheduled Road Maintenance: Rizal Avenue', copy: 'Please be advised of temporary lane closures along Rizal Avenue for drainage upgrades.', tone: 'blue' as const },
  { category: 'Events', date: 'Apr 20, 2026', title: 'Quarterly General Assembly and Town Hall Meeting', copy: 'Join the community center this Sunday to discuss the proposed budget and projects.', tone: 'orange' as const },
  { category: 'Notice', date: 'Apr 15, 2026', title: 'Urgent: Power Interruption in District 4', copy: 'Meralco has announced preventive maintenance affecting households between 1 PM and 4 PM.', tone: 'red' as const },
];

export default function NewsPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ health: true, infrastructure: true, events: true, notice: true });

  const visibleNews = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return newsItems.filter((item) => {
      const allowed = item.category === 'Health' ? filters.health : item.category === 'Infrastructure' ? filters.infrastructure : item.category === 'Events' ? filters.events : filters.notice;
      const matchesQuery = !normalized || [item.category, item.title, item.copy].some((value) => value.toLowerCase().includes(normalized));
      return allowed && matchesQuery;
    });
  }, [filters, query]);

  return (
    <PortalFrame title="News & Announcements" subtitle="Search, filter, and read community updates.">
      <section className="portal-card" style={{ padding: 14, marginBottom: 18 }}>
        <input className="input white" placeholder="Search announcements..." value={query} onChange={(event) => setQuery(event.target.value)} />
      </section>

      <section className="portal-card" style={{ padding: 18, marginBottom: 18 }}>
        <h2 className="panel-title" style={{ marginBottom: 16 }}>Filter News</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, color: '#44506a', fontWeight: 600 }}>
          <label><input type="checkbox" checked={filters.health} onChange={(event) => setFilters((current) => ({ ...current, health: event.target.checked }))} /> Health & Safety</label>
          <label><input type="checkbox" checked={filters.infrastructure} onChange={(event) => setFilters((current) => ({ ...current, infrastructure: event.target.checked }))} /> Infrastructure</label>
          <label><input type="checkbox" checked={filters.events} onChange={(event) => setFilters((current) => ({ ...current, events: event.target.checked }))} /> Community Events</label>
          <label><input type="checkbox" checked={filters.notice} onChange={(event) => setFilters((current) => ({ ...current, notice: event.target.checked }))} /> Notices</label>
        </div>
      </section>

      <section style={{ display: 'grid', gap: 14 }}>
        <div className="portal-card" style={{ padding: 18, background: '#243cad', color: '#fff' }}>
          <h2 className="panel-title" style={{ color: '#fff', marginBottom: 12 }}>AI News Summary</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7, margin: 0 }}>Get a concise weekly summary of all barangay updates and official notices tailored to your residence area.</p>
          <button className="button" style={{ marginTop: 18, width: '100%', background: '#fff', color: '#243cad' }}>Generate Insights</button>
        </div>

        {visibleNews.map((item) => <NewsCard key={item.title} {...item} />)}
      </section>
    </PortalFrame>
  );
}

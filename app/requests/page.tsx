"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { PortalFrame } from '@/components/portal/PortalFrame';
import { requestJson } from '@/lib/client-api';

type RequestItem = {
  id: string;
  residentName: string;
  type: string;
  dateFiled: string;
  status: string;
  priority: string;
};

export default function RequestsPage() {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<RequestItem[]>([]);

  useEffect(() => {
    void requestJson<{ data: { items: RequestItem[] } }>('/api/requests').then((response) => setItems(response.data.items ?? []));
  }, []);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return items;
    }

    return items.filter((item) => [item.id, item.residentName, item.type, item.status].some((value) => value.toLowerCase().includes(normalized)));
  }, [items, query]);

  return (
    <PortalFrame title="My Document Requests" subtitle="Track and manage submitted applications in real time.">
      <section className="portal-card" style={{ padding: 14, marginBottom: 18 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 12 }}>
          <input className="input white" placeholder="Search Request ID..." value={query} onChange={(event) => setQuery(event.target.value)} />
          <Link href="/request-document" className="button button-primary" style={{ display: 'grid', placeItems: 'center' }}>+ New Request</Link>
        </div>
      </section>

      <section className="stat-grid" style={{ marginBottom: 18 }}>
        <article className="stat-card" style={{ borderLeft: '5px solid #3f83f8' }}>
          <div style={{ color: '#6f778b', fontSize: 12, fontWeight: 700 }}>Total Requests</div>
          <div className="count">12</div>
          <div style={{ color: '#2faf4d', fontWeight: 800 }}>+2 Today</div>
        </article>
        <article className="stat-card" style={{ borderLeft: '5px solid #f59e0b' }}>
          <div style={{ color: '#6f778b', fontSize: 12, fontWeight: 700 }}>In Progress</div>
          <div className="count">3</div>
          <div style={{ color: '#6f778b', fontWeight: 600 }}>Awaiting review</div>
        </article>
        <article className="stat-card" style={{ borderLeft: '5px solid #2faf4d' }}>
          <div style={{ color: '#6f778b', fontSize: 12, fontWeight: 700 }}>Completed</div>
          <div className="count">8</div>
          <div style={{ color: '#6f778b', fontWeight: 600 }}>Ready for release</div>
        </article>
        <article className="stat-card" style={{ borderLeft: '5px solid #ef4444' }}>
          <div style={{ color: '#6f778b', fontSize: 12, fontWeight: 700 }}>Ready for Pickup</div>
          <div className="count">1</div>
          <div style={{ color: '#6f778b', fontWeight: 600 }}>Action required</div>
        </article>
      </section>

      <section className="portal-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 18 }}>
        <div style={{ background: '#2faf4d', color: '#fff', padding: '18px 20px', fontWeight: 800, letterSpacing: '0.03em' }}>ACTIVE REQUESTS HISTORY</div>
        <div style={{ padding: 18, display: 'grid', gap: 14 }}>
          {filteredItems.length === 0 ? (
            <div className="section-card section-pad" style={{ textAlign: 'center', color: '#6f778b' }}>
              No requests found.
            </div>
          ) : filteredItems.map((item) => (
            <article key={item.id} className="section-card section-pad">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <h3 className="panel-title" style={{ marginBottom: 8 }}>{item.id}</h3>
                  <p className="section-subtitle">Service: {item.type}</p>
                  <p className="section-subtitle">Resident: {item.residentName}</p>
                  <p className="section-subtitle">Date: {new Date(item.dateFiled).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <span className={item.status === 'Ready for Pickup' ? 'badge badge-danger' : 'badge'} style={item.status !== 'Ready for Pickup' ? { background: '#eaf4ff', color: '#2440ad' } : undefined}>{item.status}</span>
              </div>
              <Link href="/request-document" className="button button-primary" style={{ display: 'inline-grid', placeItems: 'center', marginTop: 14, minWidth: 128 }}>View Details</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="portal-card" style={{ padding: 18, marginBottom: 18, borderTop: '4px solid #a855f7' }}>
        <h2 className="panel-title" style={{ marginBottom: 10 }}>Smart Insights</h2>
        <p className="section-subtitle">Based on your history, you usually request a Community Tax Certificate in January. Set a reminder?</p>
        <button className="button button-gradient" style={{ marginTop: 14, width: '100%' }}>Set Smart Reminder</button>
      </section>
    </PortalFrame>
  );
}

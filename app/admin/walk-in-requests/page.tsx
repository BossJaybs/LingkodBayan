import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function WalkInRequestsPage() {
  return (
    <AdminShell activePath="/admin/walk-in-requests" title="Walk-in Clearance Request" subtitle="Manual entry for residents applying in person.">
      <section className="admin-grid two-up">
        <article className="admin-card">
          <div className="card-head">
            <h3 className="admin-card-title">Personal Information</h3>
            <AdminBadge tone="green">Required</AdminBadge>
          </div>
          <div className="settings-grid" style={{ marginTop: 16 }}>
            <input className="input white" placeholder="Full name" />
            <input className="input white" placeholder="Resident ID Number" />
            <input className="input white" placeholder="Contact Number" />
            <input className="input white" placeholder="Email Address" />
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <AdminBadge tone="blue">Single</AdminBadge>
            <AdminBadge tone="green">Married</AdminBadge>
            <AdminBadge tone="amber">Widowed</AdminBadge>
          </div>
        </article>

        <article className="admin-card">
          <div className="card-head">
            <h3 className="admin-card-title">Payment Details</h3>
            <AdminBadge tone="amber">Summary</AdminBadge>
          </div>
          <div className="settings-grid" style={{ marginTop: 16 }}>
            <input className="input white" placeholder="O.R. Number" />
            <input className="input white" placeholder="Amount Paid (PHP)" />
          </div>
          <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Service Fee</span><strong>₱ 50.00</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Document Fee</span><strong>₱ 100.00</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}><span>Total</span><strong style={{ color: '#1f8d3d' }}>₱ 150.00</strong></div>
          </div>
        </article>
      </section>

      <AdminSection title="Document Details" subtitle="Clearance type and validation checklist shown as a module card.">
        <div className="admin-grid two-up">
          <article className="admin-card">
            <input className="input white" defaultValue="Barangay Clearance" />
            <div className="section-card section-pad" style={{ marginTop: 16, borderLeft: '4px solid #2faf4d' }}>
              <strong>Selected clearance is ready for processing.</strong>
            </div>
          </article>
          <article className="admin-card admin-banner alt">
            <h3 className="admin-card-title">AI Assistant Insight</h3>
            <p>Resident Juan P. Dela Cruz last issued a clearance 14 days ago. Verify if this is a duplicate request.</p>
          </article>
        </div>
      </AdminSection>

      <AdminStatCard label="Walk-in Queue" value="12" note="2 pending validation" tone="green" />
    </AdminShell>
  );
}

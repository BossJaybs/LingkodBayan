import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function DigitalRequestsPage() {
  return (
    <AdminShell activePath="/admin/digital-requests" title="Request Details: REQ-2024-0892" subtitle="Review request details before approval.">
      <section className="admin-grid two-up">
        <article className="admin-card">
          <div className="card-head">
            <AdminBadge tone="red">AI PRIORITY: URGENT</AdminBadge>
            <span className="admin-muted">Submitted: Oct 24, 2024 • 02:34 PM</span>
          </div>
          <div className="admin-grid two-up" style={{ marginTop: 18 }}>
            <div>
              <div className="admin-muted">Full Name</div>
              <h3 className="admin-card-title">Ricardo dela Cruz Jr.</h3>
              <div className="admin-muted" style={{ marginTop: 12 }}>Resident ID</div>
              <strong>RES-NCR-99120</strong>
            </div>
            <div>
              <div className="admin-muted">Purpose</div>
              <h3 className="admin-card-title">Local Employment</h3>
              <div className="admin-muted" style={{ marginTop: 12 }}>Verification Status</div>
              <AdminBadge tone="green">Verified</AdminBadge>
            </div>
          </div>
        </article>

        <article className="admin-card">
          <h3 className="admin-card-title">Processing Log</h3>
          <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
            <div className="section-card section-pad">Request Submitted</div>
            <div className="section-card section-pad">AI Priority Assigned</div>
            <div className="section-card section-pad">Pending Review</div>
          </div>
        </article>
      </section>

      <AdminSection title="Digital Request Details" subtitle="Attached documents and purpose field are shown as in the reference UI.">
        <div className="admin-grid two-up">
          <article className="admin-card">
            <div className="settings-grid">
              <input className="input white" defaultValue="Certificate of Good Moral Character" />
              <input className="input white" defaultValue="Valid_ID_DelaCruz.pdf" />
              <textarea className="input white" rows={5} defaultValue="Application for local scholarship program." />
              <input className="input white" defaultValue="Scholarship_Notice.pdf" />
            </div>
          </article>
          <article className="admin-card admin-banner alt">
            <h3 className="admin-card-title">AI Background Check</h3>
            <p>Resident has no pending local litigation. Historical records show repeated scholarship-related requests with matching patterns.</p>
          </article>
        </div>
      </AdminSection>

      <AdminStatCard label="Forms Completed" value="08" note="1 awaiting final approval" tone="blue" />
    </AdminShell>
  );
}

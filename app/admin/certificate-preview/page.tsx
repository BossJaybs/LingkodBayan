import { AdminBadge, AdminSection } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function CertificatePreviewPage() {
  return (
    <AdminShell activePath="/admin/certificate-preview" title="Certificate Preview" subtitle="Review the document details before final issuance.">
      <section className="admin-grid two-up">
        <article className="admin-card" style={{ minHeight: 760 }}>
          <div style={{ textAlign: 'center', padding: '12px 8px' }}>
            <div className="admin-muted" style={{ letterSpacing: '0.2em', fontSize: 12 }}>REPUBLIC OF THE PHILIPPINES</div>
            <h2 className="admin-card-title" style={{ fontSize: 28, marginTop: 20 }}>CERTIFICATE OF RESIDENCY</h2>
            <div style={{ height: 2, background: '#2faf4d', width: '60%', margin: '16px auto 24px' }} />
          </div>
          <div className="section-card section-pad" style={{ minHeight: 520, lineHeight: 1.8 }}>
            <p><strong>This is to certify that</strong> Ricardo S. Mercado is a bonafide resident of Barangay San Lorenzo, Rizal.</p>
            <p>Based on our records, the above-named person has been a resident of this community for twelve (12) years and is known to be of good moral character.</p>
            <p>This certification is being issued upon request for local employment purposes.</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
            <div className="admin-muted">THUMBMARK</div>
            <div style={{ textAlign: 'center' }}>
              <strong>HON. ALBERTO C. VARGAS</strong>
              <div className="admin-muted">Punong Barangay</div>
            </div>
          </div>
        </article>

        <div style={{ display: 'grid', gap: 16 }}>
          <article className="admin-card">
            <h3 className="admin-card-title">Request Details</h3>
            <p className="admin-muted">Resident Name</p>
            <strong>Ricardo Mercado</strong>
            <p className="admin-muted" style={{ marginTop: 12 }}>Purpose</p>
            <strong>Local Employment</strong>
            <p className="admin-muted" style={{ marginTop: 12 }}>Assigned Clerk</p>
            <strong>Maria S. Clara</strong>
          </article>
          <button className="button button-primary">Print Document</button>
          <button className="button button-dark">Download PDF</button>
          <button className="button button-secondary">Modify Details</button>
          <AdminSection title="Processing History">
            <div className="admin-card">
              <div>Approved for Release</div>
              <div className="admin-muted">Oct 24, 10:30 AM</div>
            </div>
          </AdminSection>
          <article className="admin-banner alt">
            <h3 className="admin-card-title">AI Audit Suggestion</h3>
            <p>Resident records indicate a pending community service requirement before official release.</p>
          </article>
        </div>
      </section>
    </AdminShell>
  );
}

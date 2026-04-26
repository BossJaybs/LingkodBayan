import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function ComplaintsPage() {
  return (
    <AdminShell activePath="/admin/complaints" title="Complaints List" subtitle="Review and resolve community issues effectively.">
      <section className="admin-grid four-up">
        <AdminStatCard label="Open Issues" value="24" note="Needs response" tone="red" />
        <AdminStatCard label="Noise" value="8" note="Active complaints" tone="amber" />
        <AdminStatCard label="Sanitation" value="5" note="Assigned" tone="green" />
        <AdminStatCard label="Resolved" value="11" note="Closed this week" tone="blue" />
      </section>

      <AdminSection title="Complaint Cards" subtitle="Category pills and status badges follow the reference screenshots.">
        <div className="admin-grid two-up">
          <article className="admin-card complaint-card urgent">
            <div className="card-head">
              <div>
                <h3 className="admin-card-title">Juan Dela Cruz</h3>
                <p className="admin-muted">Reported Oct 24, 2023</p>
              </div>
              <AdminBadge tone="red">URGENT</AdminBadge>
            </div>
            <p><strong>Type:</strong> Noise Complaint</p>
            <p><strong>Address:</strong> Zone 4, Maple Street</p>
            <p>Persistent loud music coming from the neighbor&apos;s house after midnight.</p>
          </article>

          <article className="admin-card complaint-card pending">
            <div className="card-head">
              <div>
                <h3 className="admin-card-title">Maria Santos</h3>
                <p className="admin-muted">Reported Oct 23, 2023</p>
              </div>
              <AdminBadge tone="amber">PENDING</AdminBadge>
            </div>
            <p><strong>Type:</strong> Sanitation</p>
            <p><strong>Address:</strong> Block 7, Narra Street</p>
            <p>Improper garbage disposal is attracting pests and causing odors near the drainage.</p>
          </article>
        </div>
      </AdminSection>

      <article className="admin-card admin-banner alt">
        <h3 className="admin-card-title">AI Analytics Insight</h3>
        <p>Noise complaints are 30% higher this week in Zone 4. Recommend a patrol route during peak complaint hours.</p>
      </article>
    </AdminShell>
  );
}

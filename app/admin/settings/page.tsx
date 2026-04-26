import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function SettingsPage() {
  return (
    <AdminShell activePath="/admin/settings" title="Settings" subtitle="Configure profile, security, notifications, and system preferences.">
      <section className="admin-grid two-up">
        <article className="admin-card">
          <div className="card-head">
            <h3 className="admin-card-title">Profile Information</h3>
            <AdminBadge tone="green">Verified</AdminBadge>
          </div>
          <div className="profile-row">
            <div className="profile-photo">👤</div>
            <div>
              <p className="admin-muted">Upload a professional high-resolution photo for your official profile.</p>
              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button className="button button-primary">Change Photo</button>
                <button className="button button-secondary">Remove</button>
              </div>
            </div>
          </div>
          <div className="settings-grid">
            <input className="input white" defaultValue="Ricardo S. Dela Cruz" />
            <input className="input white" defaultValue="ricardo.delacruz@lingkodbayan.gov" />
            <input className="input white" defaultValue="Barangay Administrator" />
            <input className="input white" defaultValue="+63 917 123 4567" />
          </div>
        </article>

        <article className="admin-card">
          <h3 className="admin-card-title">Account Security</h3>
          <div className="settings-grid">
            <input className="input white" type="password" defaultValue="password" />
            <input className="input white" type="password" defaultValue="password" />
            <input className="input white" type="password" defaultValue="password" />
            <button className="button button-primary">Update Password</button>
          </div>
          <AdminSection title="System Suggestions" subtitle="AI-generated safety and optimization recommendations.">
            <article className="admin-banner alt" style={{ margin: 0 }}>
              <h3 className="admin-card-title">Weekly Database Backup</h3>
              <p>Our AI agent suggests scheduling backups during low-traffic periods to prevent portal lag.</p>
            </article>
          </AdminSection>
        </article>
      </section>

      <AdminSection title="Notification Preferences" subtitle="Control email, SMS, and push notifications.">
        <div className="admin-card admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Event Type</th>
                <th>Email</th>
                <th>SMS Alert</th>
                <th>Push</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>New Resident Requests</td>
                <td>Yes</td>
                <td>No</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td>Urgent Complaints</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td>System Updates</td>
                <td>Yes</td>
                <td>No</td>
                <td>No</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AdminSection>

      <section className="admin-grid two-up">
        <AdminStatCard label="System Status" value="Active" note="All modules operational" tone="green" />
        <article className="admin-card admin-banner blue">
          <h3 className="admin-card-title">Administrative Suggestion</h3>
          <p>Geo-fenced session locks are recommended for field operations to protect logins from unusual access patterns.</p>
        </article>
      </section>
    </AdminShell>
  );
}

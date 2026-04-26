import { AdminBadge, AdminMetric, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function DashboardPage() {
  return (
    <AdminShell
      activePath="/admin/dashboard"
      title="Dashboard"
      subtitle="Monitor community activity, requests, and administrative workload."
    >
      <section className="admin-grid four-up">
        <AdminStatCard label="Total Residents" value="1,284" note="+2.4% from last month" tone="green" />
        <AdminStatCard label="Registered Voters" value="942" note="73% of total population" tone="blue" />
        <AdminStatCard label="Households" value="312" note="Avg. 4.1 members per unit" tone="green" />
        <AdminStatCard label="Pending Requests" value="18" note="Requires validation" tone="amber" />
      </section>

      <AdminSection title="AI-Powered Insights" subtitle="Key patterns detected across recent activity.">
        <div className="admin-grid three-up">
          <article className="admin-card admin-callout blue">
            <AdminBadge tone="blue">FREQUENT REQUEST</AdminBadge>
            <h3 className="admin-card-title">Most Common Request: Barangay Clearance (38%)</h3>
          </article>
          <article className="admin-card admin-callout green">
            <AdminBadge tone="green">EFFICIENCY NOTE</AdminBadge>
            <h3 className="admin-card-title">Peak Hours: 9AM-11AM weekdays</h3>
          </article>
          <article className="admin-card admin-callout amber">
            <AdminBadge tone="amber">ISSUE ALERT</AdminBadge>
            <h3 className="admin-card-title">Recurring Complaint Area: Zone 3 - Noise</h3>
          </article>
        </div>
      </AdminSection>

      <section className="admin-grid two-up">
        <article className="admin-card">
          <div className="admin-card-header">
            <h3 className="admin-card-title">Workload Distribution</h3>
            <span className="admin-muted">Current active tasks</span>
          </div>
          <div className="bar-list">
            <div className="bar-row"><span>Juan Dela Cruz</span><div className="bar"><i style={{ width: '82%', background: '#ef4444' }} /></div><strong>12 High Priority Tasks</strong></div>
            <div className="bar-row"><span>Maria Santos</span><div className="bar"><i style={{ width: '58%', background: '#f59e0b' }} /></div><strong>8 Moderate Tasks</strong></div>
            <div className="bar-row"><span>Antonio Rizal</span><div className="bar"><i style={{ width: '34%', background: '#2faf4d' }} /></div><strong>5 Routine Tasks</strong></div>
          </div>
        </article>

        <article className="admin-card admin-banner">
          <h3 className="admin-card-title">Upcoming Voter Registration</h3>
          <p>The COMELEC mobile registration booth will be at the Community Center on October 15-16.</p>
          <button className="button button-dark" style={{ width: 'fit-content' }}>View Schedule</button>
        </article>
      </section>
    </AdminShell>
  );
}

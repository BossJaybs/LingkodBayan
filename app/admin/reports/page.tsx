import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';

export default function ReportsPage() {
  return (
    <AdminShell activePath="/admin/reports" title="Reports & Demographic Analytics" subtitle="Comprehensive overview of population, employment, and voter distribution.">
      <section className="admin-card admin-filter-bar">
        <button className="toolbar-button">Voter: All</button>
        <button className="toolbar-button">Subdivision: All</button>
        <button className="toolbar-button">Date Range</button>
        <button className="button button-primary" style={{ marginLeft: 'auto' }}>Apply Filters</button>
      </section>

      <section className="admin-grid three-up">
        <AdminStatCard label="Verified Voters" value="8,930" note="By current filters" tone="green" />
        <AdminStatCard label="Employment Rate" value="87%" note="Tracked residents" tone="blue" />
        <AdminStatCard label="Population Growth" value="+3.2%" note="Year over year" tone="amber" />
      </section>

      <AdminSection title="Analytics Panels">
        <div className="admin-grid three-up">
          <article className="admin-card admin-chart">
            <h3 className="admin-card-title">Residents by Subdivision</h3>
          </article>
          <article className="admin-card admin-chart circle">
            <h3 className="admin-card-title">Employment Status Distribution</h3>
            <div className="chart-ring"><span>1.2K</span></div>
          </article>
          <article className="admin-card admin-chart line">
            <h3 className="admin-card-title">Population Growth Over Years</h3>
          </article>
        </div>
      </AdminSection>

      <article className="admin-card admin-callout purple">
        <AdminBadge tone="blue">AI OVERSIGHT INSIGHT</AdminBadge>
        <h3 className="admin-card-title">Population density in Greenview Estates has increased by 14.2% this quarter.</h3>
        <p>Recommendation: initiate a resident verification sweep to capture unregistered residents identified in recent data sweeps.</p>
      </article>
    </AdminShell>
  );
}

"use client";

import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';
import { useEffect, useState } from 'react';
import { requestJson } from '@/lib/client-api';

type Resident = {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  subdivision: string;
  block: string;
  lot: string;
  yearsLived: number;
  occupation: string;
  voter: 'YES' | 'NO';
  status: 'PERMANENT' | 'TRANSIENT';
};

type ResidentsResponse = {
  success: boolean;
  data: { items: Resident[]; total: number };
};

export default function ResidentsPage() {
  const [rows, setRows] = useState<Resident[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadResidents() {
      try {
        const response = await requestJson<ResidentsResponse>('/api/residents');

        if (!active) {
          return;
        }

        setRows(response.data.items);
        setTotal(response.data.total);
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load residents');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadResidents();

    return () => {
      active = false;
    };
  }, []);

  return (
    <AdminShell activePath="/admin/residents" title="Residents Registry" subtitle="Manage and monitor all registered community members.">
      <section className="admin-grid four-up">
        <AdminStatCard label="Total Residents" value={String(total || 0)} note="Loaded from API" tone="green" />
        <AdminStatCard label="Voters" value={String(rows.filter((resident) => resident.voter === 'YES').length)} note="Active records" tone="blue" />
        <AdminStatCard label="Subdivisions" value="14" note="Urban and rural mix" tone="green" />
        <AdminStatCard label="AI Insights" value="3.5%" note="Growth predicted next quarter" tone="amber" />
      </section>

      <AdminSection title="Resident Directory" subtitle="All records are shown with status and household assignment.">
        <div className="admin-card admin-table-wrap">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <button className="toolbar-button">All Subdivisions</button>
              <button className="toolbar-button">Voter Status</button>
            </div>
            <div className="admin-muted">Showing {rows.length} of {total} residents</div>
          </div>
          {error ? (
            <div style={{ padding: 18, color: '#ef4444', fontWeight: 700 }}>{error}</div>
          ) : isLoading ? (
            <div style={{ padding: 18 }}>Loading residents...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Subdivision</th>
                  <th>Blk / Lot</th>
                  <th>Years Lived</th>
                  <th>Occupation</th>
                  <th>Voter</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((resident) => {
                  const fullName = `${resident.firstName} ${resident.middleName} ${resident.lastName}`.replace(/\s+/g, ' ').trim();

                  return (
                    <tr key={resident.id}>
                      <td>
                        <strong>{fullName}</strong>
                        <div className="admin-muted">{resident.id}</div>
                      </td>
                      <td>{resident.subdivision}</td>
                      <td>{resident.block} / {resident.lot}</td>
                      <td>{resident.yearsLived} Years</td>
                      <td>{resident.occupation}</td>
                      <td><AdminBadge tone={resident.voter === 'YES' ? 'green' : 'red'}>{resident.voter}</AdminBadge></td>
                      <td><AdminBadge tone={resident.status === 'PERMANENT' ? 'blue' : 'amber'}>{resident.status}</AdminBadge></td>
                      <td><span className="admin-action">Edit</span> <span className="admin-action danger">Delete</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </AdminSection>
    </AdminShell>
  );
}

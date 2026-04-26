"use client";

import { AdminBadge, AdminSection, AdminStatCard } from '@/components/admin/AdminBlocks';
import { AdminShell } from '@/components/admin/AdminShell';
import { useEffect, useState } from 'react';
import { requestJson } from '@/lib/client-api';

type RequestRecord = {
  id: string;
  residentName: string;
  type: string;
  dateFiled: string;
  priority: 'URGENT' | 'MEDIUM' | 'STANDARD' | 'LOW';
  status: 'Pending' | 'Processing' | 'Completed' | 'Ready for Pickup';
  assignedTo: string;
};

type RequestsResponse = {
  success: boolean;
  data: { items: RequestRecord[]; total: number };
};

export default function RequestsPage() {
  const [rows, setRows] = useState<RequestRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRequests() {
      try {
        const response = await requestJson<RequestsResponse>('/api/requests');

        if (!active) {
          return;
        }

        setRows(response.data.items);
        setTotal(response.data.total);
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load requests');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadRequests();

    return () => {
      active = false;
    };
  }, []);

  return (
    <AdminShell activePath="/admin/requests" title="Request Management" subtitle="Review and process official barangay document requests.">
      <section className="admin-grid four-up">
        <AdminStatCard label="Total Requests" value={String(total || 0)} note="Loaded from API" tone="green" />
        <AdminStatCard label="In Progress" value={String(rows.filter((request) => request.status === 'Processing').length)} note="Needs attention" tone="amber" />
        <AdminStatCard label="Completed" value={String(rows.filter((request) => request.status === 'Completed').length)} note="Released already" tone="blue" />
        <AdminStatCard label="Ready" value={String(rows.filter((request) => request.status === 'Ready for Pickup').length)} note="For pickup" tone="green" />
      </section>

      <AdminSection title="Request Queue" subtitle="AI tags are shown on each request row.">
        <div className="admin-card admin-table-wrap">
          {error ? (
            <div style={{ padding: 18, color: '#ef4444', fontWeight: 700 }}>{error}</div>
          ) : isLoading ? (
            <div style={{ padding: 18 }}>Loading requests...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Resident Name</th>
                  <th>Type</th>
                  <th>Date Filed</th>
                  <th>AI Priority</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((request) => (
                  <tr key={request.id}>
                    <td><strong>{request.id}</strong></td>
                    <td>{request.residentName}</td>
                    <td>{request.type}</td>
                    <td>{new Date(request.dateFiled).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                    <td><AdminBadge tone={request.priority === 'URGENT' ? 'red' : request.priority === 'MEDIUM' ? 'amber' : 'green'}>{request.priority}</AdminBadge></td>
                    <td><AdminBadge tone={request.status === 'Completed' ? 'green' : request.status === 'Processing' ? 'blue' : 'amber'}>{request.status}</AdminBadge></td>
                    <td>{request.assignedTo}</td>
                    <td><span className="admin-action">View</span> <span className="admin-action">Assign</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </AdminSection>

      <article className="admin-card admin-banner alt">
        <h3 className="admin-card-title">AI Request Classification Active</h3>
        <p>The system is currently scanning incoming requests to detect urgent or safety-related cases automatically.</p>
      </article>
    </AdminShell>
  );
}

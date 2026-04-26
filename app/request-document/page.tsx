"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PortalFrame } from '@/components/portal/PortalFrame';
import { requestJson } from '@/lib/client-api';

const documentOptions = ['Barangay Clearance', 'Certificate of Residency', 'Community Tax Certificate', 'Good Moral Certificate', 'Indigency Certificate'];

export default function RequestDocumentPage() {
  const router = useRouter();
  const [residentName, setResidentName] = useState('Sample User');
  const [type, setType] = useState('Barangay Clearance');
  const [purpose, setPurpose] = useState('For personal and employment requirements.');
  const [copies, setCopies] = useState('1');
  const [method, setMethod] = useState('Pick-up at Barangay Hall');
  const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'URGENT'>('MEDIUM');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get('service');
    if (service) {
      setType(service);
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await requestJson('/api/requests', {
        method: 'POST',
        body: JSON.stringify({
          residentName,
          type,
          purpose,
          priority,
          assignedTo: method,
        }),
      });

      router.push('/requests');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to submit request');
      setSaving(false);
    }
  }

  return (
    <PortalFrame title="Request Document" subtitle="Complete the form below to file your official document request.">
      <section className="portal-card section-pad" style={{ marginBottom: 18 }}>
        <h2 className="panel-title" style={{ letterSpacing: '0.08em', color: '#6f778b', marginBottom: 18 }}>REQUEST PROGRESS</h2>
        <div style={{ display: 'grid', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 14, alignItems: 'center' }}>
            <div className="step-circle" style={{ background: '#1f8d3d', color: '#fff' }}>✓</div>
            <div>
              <div className="panel-title" style={{ fontSize: 18 }}>Personal Info</div>
              <div style={{ color: '#1f8d3d', fontWeight: 700 }}>Completed</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 14, alignItems: 'center' }}>
            <div className="step-circle" style={{ background: '#2440ad', color: '#fff' }}>2</div>
            <div>
              <div className="panel-title" style={{ fontSize: 18 }}>Document Details</div>
              <div style={{ color: '#2440ad', fontWeight: 700 }}>In Progress</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 14, alignItems: 'center' }}>
            <div className="step-circle">3</div>
            <div>
              <div className="panel-title" style={{ fontSize: 18, color: '#9aa3b9' }}>Requirements</div>
              <div style={{ color: '#9aa3b9', fontWeight: 700 }}>Pending</div>
            </div>
          </div>
        </div>
      </section>

      <section className="portal-card" style={{ padding: 18, borderTop: '4px solid #a855f7', marginBottom: 18 }}>
        <h2 className="panel-title" style={{ marginBottom: 10 }}>AI Processing Estimator</h2>
        <p className="section-subtitle">Based on current office volume, this document is expected to be ready within 24-48 hours.</p>
      </section>

      <form onSubmit={handleSubmit} className="portal-card" style={{ overflow: 'hidden', marginBottom: 18 }}>
        <div style={{ background: '#0c7a2e', color: '#fff', padding: '16px 18px', fontWeight: 800 }}>STEP 2: DOCUMENT DETAILS & PURPOSE</div>
        <div style={{ padding: 18, display: 'grid', gap: 14 }}>
          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ color: '#3f475e', fontWeight: 700 }}>Resident Name</span>
            <input className="input white" value={residentName} onChange={(event) => setResidentName(event.target.value)} required />
          </label>
          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ color: '#3f475e', fontWeight: 700 }}>Select Document Type</span>
            <select className="input white" value={type} onChange={(event) => setType(event.target.value)}>
              {documentOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ color: '#3f475e', fontWeight: 700 }}>Purpose of Request</span>
            <textarea className="input white" rows={4} value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="Explain why you need this document" />
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <label style={{ display: 'grid', gap: 8 }}>
              <span style={{ color: '#3f475e', fontWeight: 700 }}>Number of Copies</span>
              <input className="input white" value={copies} onChange={(event) => setCopies(event.target.value)} />
            </label>
            <label style={{ display: 'grid', gap: 8 }}>
              <span style={{ color: '#3f475e', fontWeight: 700 }}>Collection Method</span>
              <select className="input white" value={method} onChange={(event) => setMethod(event.target.value)}>
                <option>Pick-up at Barangay Hall</option>
                <option>Email copy</option>
                <option>Pick-up by authorized representative</option>
              </select>
            </label>
          </div>
          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ color: '#3f475e', fontWeight: 700 }}>Priority</span>
            <select className="input white" value={priority} onChange={(event) => setPriority(event.target.value as 'LOW' | 'MEDIUM' | 'URGENT')}>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Standard</option>
              <option value="URGENT">Urgent</option>
            </select>
          </label>
          <div className="section-card section-pad" style={{ background: '#eff7ff', borderLeft: '4px solid #3f83f8' }}>
            <strong style={{ color: '#2440ad' }}>Digital copies are usually processed faster than physical pickups.</strong>
          </div>
          {message ? <div className="badge badge-danger" style={{ width: 'fit-content' }}>{message}</div> : null}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <button type="button" className="button button-secondary" onClick={() => router.back()}>Previous Step</button>
            <button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Submitting...' : 'Submit Request'}</button>
          </div>
        </div>
      </form>

      <section className="portal-card section-pad" style={{ marginBottom: 18 }}>
        <h2 className="panel-title" style={{ fontSize: 14, letterSpacing: '0.08em', color: '#6f778b' }}>ESTIMATED FEES</h2>
        <div style={{ display: 'grid', gap: 10, marginTop: 12, color: '#39415a', fontWeight: 600 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Document Fee</span><strong>PHP 50.00</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Service Charge</span><strong>PHP 15.00</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}><span>Total Amount</span><strong style={{ color: '#1f8d3d' }}>PHP 65.00</strong></div>
        </div>
      </section>

      <section className="portal-card section-pad" style={{ marginBottom: 18 }}>
        <h2 className="panel-title" style={{ fontSize: 14, letterSpacing: '0.08em', color: '#6f778b' }}>READY THESE ITEMS</h2>
        <ul style={{ paddingLeft: 18, color: '#39415a', lineHeight: 1.8 }}>
          <li>Valid Government ID (Front & Back)</li>
          <li>Proof of Residence</li>
          <li>Recent 2x2 Photo</li>
        </ul>
      </section>

      <section className="portal-card" style={{ padding: 18, background: '#12206c', color: '#fff' }}>
        <h2 className="panel-title" style={{ color: '#fff', marginBottom: 8 }}>Need Help?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.6 }}>Our citizen helpdesk is available 24/7 for technical assistance.</p>
        <button type="button" className="button" style={{ width: '100%', background: '#fff', color: '#12206c', marginTop: 10 }}>Chat with Support</button>
      </section>
    </PortalFrame>
  );
}

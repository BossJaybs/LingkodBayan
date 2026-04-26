"use client";

import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { PortalFrame } from '@/components/portal/PortalFrame';
import { requestJson } from '@/lib/client-api';

const categories = ['Noise', 'Sanitation', 'Dispute', 'Flooding', 'Others'] as const;

export default function ComplaintsPage() {
  const router = useRouter();
  const [residentName, setResidentName] = useState('Sample User');
  const [category, setCategory] = useState<(typeof categories)[number]>('Noise');
  const [address, setAddress] = useState('Zone 3, Sample Street');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await requestJson('/api/complaints', {
        method: 'POST',
        body: JSON.stringify({ residentName, category, address, description }),
      });

      router.push('/user/dashboard');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to submit complaint');
      setSaving(false);
    }
  }

  return (
    <PortalFrame title="Report a Community Issue" subtitle="Send a complaint or concern and the barangay team will review it.">
      <form className="portal-card section-pad" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
        <label style={{ display: 'grid', gap: 8 }}>
          <span style={{ color: '#3f475e', fontWeight: 700 }}>Resident Name</span>
          <input className="input white" value={residentName} onChange={(event) => setResidentName(event.target.value)} required />
        </label>
        <label style={{ display: 'grid', gap: 8 }}>
          <span style={{ color: '#3f475e', fontWeight: 700 }}>Complaint Category</span>
          <select className="input white" value={category} onChange={(event) => setCategory(event.target.value as typeof categories[number])}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label style={{ display: 'grid', gap: 8 }}>
          <span style={{ color: '#3f475e', fontWeight: 700 }}>Address / Location</span>
          <input className="input white" value={address} onChange={(event) => setAddress(event.target.value)} required />
        </label>
        <label style={{ display: 'grid', gap: 8 }}>
          <span style={{ color: '#3f475e', fontWeight: 700 }}>Description</span>
          <textarea className="input white" rows={5} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe what happened and when" required />
        </label>
        {message ? <div className="badge badge-danger" style={{ width: 'fit-content' }}>{message}</div> : null}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <button type="button" className="button button-secondary" onClick={() => router.back()}>Cancel</button>
          <button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Submitting...' : 'Submit Complaint'}</button>
        </div>
      </form>
    </PortalFrame>
  );
}

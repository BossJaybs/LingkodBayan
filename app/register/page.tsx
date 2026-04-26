"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { requestJson } from '@/lib/client-api';

const subdivisionOptions = ['Select Subdivision', 'Greenview Estates', 'Sunnyvale Estates', 'Pinecrest Village'];

export default function RegisterPage() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstName: 'Juan',
    middleName: 'Santos',
    lastName: 'Dela Cruz',
    email: 'juan.dc@email.com',
    contactNumber: '0912 345 6789',
    subdivision: 'Select Subdivision',
    block: 'Block 12',
    lot: 'Lot 45',
    username: 'juan_dcruise',
    password: 'password123',
    confirmPassword: 'password123',
  });

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    if (form.password !== form.confirmPassword) {
      setMessage('Password and confirm password must match.');
      return;
    }

    setIsSubmitting(true);

    try {
      await requestJson('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          username: form.username,
          password: form.password,
          firstName: form.firstName,
          lastName: form.lastName,
        }),
      });

      router.push('/login');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to create account');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="web-auth-page">
      <form className="web-register-card" onSubmit={handleCreate}>
        <div className="web-register-topbar">
          <h1>Registration</h1>
          <button type="button" className="web-back-button" onClick={() => router.push('/login')}>
            ← Back
          </button>
        </div>

        <div className="web-register-grid">
          <label>
            <span>First Name</span>
            <input value={form.firstName} onChange={(event) => updateField('firstName', event.target.value)} />
          </label>
          <label>
            <span>Middle Name</span>
            <input value={form.middleName} onChange={(event) => updateField('middleName', event.target.value)} />
          </label>
          <label>
            <span>Last Name</span>
            <input value={form.lastName} onChange={(event) => updateField('lastName', event.target.value)} />
          </label>
          <label>
            <span>Email</span>
            <input value={form.email} onChange={(event) => updateField('email', event.target.value)} />
          </label>
          <label>
            <span>Contact Number</span>
            <input value={form.contactNumber} onChange={(event) => updateField('contactNumber', event.target.value)} />
          </label>
          <label>
            <span>Subdivision</span>
            <select value={form.subdivision} onChange={(event) => updateField('subdivision', event.target.value)}>
              {subdivisionOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Block</span>
            <input value={form.block} onChange={(event) => updateField('block', event.target.value)} />
          </label>
          <label>
            <span>Lot</span>
            <input value={form.lot} onChange={(event) => updateField('lot', event.target.value)} />
          </label>
          <label>
            <span>Username</span>
            <input value={form.username} onChange={(event) => updateField('username', event.target.value)} />
          </label>
          <label>
            <span>Password</span>
            <input value={form.password} onChange={(event) => updateField('password', event.target.value)} type="password" />
          </label>
          <label>
            <span>Confirm Password</span>
            <input value={form.confirmPassword} onChange={(event) => updateField('confirmPassword', event.target.value)} type="password" />
          </label>
          <label>
            <span>Upload Barangay ID / Valid ID</span>
            <input type="file" />
          </label>
        </div>

        <button type="submit" className="web-register-submit" disabled={isSubmitting}>
          {isSubmitting ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
        </button>

        <p className="web-register-footer">
          Already have an account? <Link href="/login">Sign In</Link>
        </p>

        {message ? <div className="web-form-message">{message}</div> : null}

        <div className="web-register-note">
          <span className="web-note-icon">i</span>
          <p>Your registration will be subject to verification by the Barangay administration. You will receive a notification once your account is approved.</p>
        </div>
      </form>
    </div>
  );
}

"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { requestJson } from '@/lib/client-api';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function fillAdmin() {
    setUsername('admin');
    setPassword('admin123');
    setMessage(null);
  }

  function fillUser() {
    setUsername('user');
    setPassword('user123');
    setMessage(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setIsSubmitting(true);

    try {
      const response = await requestJson<{ success: boolean; data: { user: { role: 'resident' | 'staff' | 'admin' } } }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });

      router.push(response.data.user.role === 'admin' || response.data.user.role === 'staff' ? '/admin/dashboard' : '/user/dashboard');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to log in');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="web-auth-page">
      <form className="web-login-card" onSubmit={handleSubmit}>
        <div className="web-login-logo" aria-hidden="true">
          <span>🛡</span>
        </div>
        <h1>LingkodBayan</h1>
        <p>Management System Portal</p>

        <div className="web-auth-fields">
          <label>
            <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Username" />
          </label>
          <label>
            <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" />
            <span className="web-password-ic">👁</span>
          </label>
        </div>

        <button type="submit" className="web-primary-button" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Log in'}
        </button>
        <Link href="/register" className="web-primary-button">
          Register
        </Link>

        <div className="web-login-links">
          <p>
            Forgot your verification code? <button type="button" onClick={() => setMessage('A verification reminder was sent to your registered contact.')}>Resend here</button>
          </p>
          <button type="button" onClick={() => setMessage('Forgot Password is not connected yet.')}>Forgot Password?</button>
        </div>

        <div className="web-sample-accounts">
          <p>Sample test accounts</p>
          <div className="web-sample-row">
            <button type="button" onClick={fillAdmin}>Use Admin</button>
            <span>admin / admin123</span>
          </div>
          <div className="web-sample-row">
            <button type="button" onClick={fillUser}>Use User</button>
            <span>user / user123</span>
          </div>
        </div>

        {message ? <div className="web-form-message">{message}</div> : null}
      </form>

      <div className="web-login-footer">Official Governance Platform of the Republic of the Philippines</div>
      <div className="web-footer-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

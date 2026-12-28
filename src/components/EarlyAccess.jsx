import React, { useState } from 'react';
import { useSupabaseWaitlist } from '../hooks/useSupabase';
import { trackEvent } from '../utils/analytics';

const ROLES = ['Brand team', 'Agency', 'Founder'];

export const EarlyAccess = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Brand team');
  const { submitWaitlist, status, errorMessage } = useSupabaseWaitlist();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    const success = await submitWaitlist(email, `landing_${role.toLowerCase().replace(/\s+/g, '_')}`);
    if (success) setEmail('');
  };

  return (
    <section className="access" id="access">
      <div className="container access-layout">
        <div>
          <h2>Get OASIX for your brand.</h2>
          <p className="lead">Access opens in small groups.</p>
          <dl className="access-facts">
            <div><dt>What happens next</dt><dd>We email you when your group opens.</dd></div>
            <div><dt>What we keep</dt><dd>Your email and team type, so we can contact you about access.</dd></div>
            <div><dt>On this page</dt><dd>We count visits and clicks, without your name or email.</dd></div>
          </dl>
        </div>

        <div className="access-form-wrap">
          <div className="role-row" role="group" aria-label="Team type">
            {ROLES.map((item) => (
              <button
                type="button"
                key={item}
                className={role === item ? 'active' : ''}
                aria-pressed={role === item}
                onClick={() => {
                  setRole(item);
                  trackEvent('role_select', { role: item });
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {status === 'success' ? (
            <div className="success-message" role="status">
              Access requested. We’ll email you when your group opens.
            </div>
          ) : (
            <form className="access-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="access-email" className="access-label">
                Work email
              </label>
              <input
                id="access-email"
                type="email"
                placeholder="you@brand.in"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                onFocus={() => trackEvent('waitlist_focus')}
                disabled={status === 'loading'}
                required
              />
              <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                {status === 'loading' ? 'Requesting…' : 'Request access'}
              </button>
            </form>
          )}

          {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
        </div>
      </div>
    </section>
  );
};

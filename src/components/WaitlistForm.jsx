import React, { useState } from 'react';
import { useSupabaseWaitlist } from '../hooks/useSupabase';
import { trackEvent } from '../utils/analytics';

export const WaitlistForm = ({ id, source }) => {
  const [email, setEmail] = useState('');
  const { submitWaitlist, status, errorMessage } = useSupabaseWaitlist();
  const loading = status === 'loading';

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await submitWaitlist(email, source);
    if (success) setEmail('');
  };

  if (status === 'success') {
    return <p className="form-done" role="status">You’re on the list. We’ll email you when your group opens.</p>;
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label htmlFor={id}>Work email</label>
      <div className="form-row">
        <input
          id={id}
          type="email"
          placeholder="you@brand.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onFocus={() => trackEvent('waitlist_focus')}
          disabled={loading}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? `${id}-error` : undefined}
          required
        />
        <button type="submit" className="btn" disabled={loading}>{loading ? 'Requesting…' : 'Request access'}</button>
      </div>
      {errorMessage && <p className="form-error" id={`${id}-error`} role="alert">{errorMessage}</p>}
    </form>
  );
};

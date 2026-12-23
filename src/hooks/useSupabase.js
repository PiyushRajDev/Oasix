import { useState, useCallback } from 'react';
import { trackEvent } from '../utils/analytics';
import { validateEmail } from '../utils/validateEmail';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// ---------------------------------------------------------------------------
// Client-side rate limiting & session dedup (module-scoped — survives re-renders)
// ---------------------------------------------------------------------------
const RATE_WINDOW_MS = 60_000; // 1-minute rolling window
const RATE_MAX = 3;            // max submissions per window
const _submissionTimestamps = [];   // ring buffer of recent submission times
const _submittedEmails = new Set(); // emails submitted this browser session

const checkRateLimit = () => {
  const now = Date.now();
  // Evict entries outside the window
  while (_submissionTimestamps.length && now - _submissionTimestamps[0] > RATE_WINDOW_MS) {
    _submissionTimestamps.shift();
  }
  if (_submissionTimestamps.length >= RATE_MAX) {
    const waitSec = Math.ceil((RATE_WINDOW_MS - (now - _submissionTimestamps[0])) / 1000);
    return { allowed: false, waitSec };
  }
  return { allowed: true };
};

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export const useSupabaseWaitlist = () => {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const submitWaitlist = useCallback(async (email, source = 'landing_page') => {
    const trimmed = (email || '').trim().toLowerCase();

    // 1. Format + structure + abuse validation
    const { valid, reason } = validateEmail(trimmed);
    if (!valid) {
      setStatus('error');
      setErrorMessage(reason);
      trackEvent('waitlist_invalid_email', { source, reason });
      return false;
    }

    // 2. Session-scoped dedup — same email already submitted this session
    if (_submittedEmails.has(trimmed)) {
      setStatus('success');
      return true;
    }

    // 3. Client-side rate limiting (3 submissions / 60 s)
    const { allowed, waitSec } = checkRateLimit();
    if (!allowed) {
      setStatus('error');
      setErrorMessage(`Too many attempts. Please wait ${waitSec}s and try again.`);
      trackEvent('waitlist_rate_limited', { source });
      return false;
    }

    setStatus('loading');
    setErrorMessage('');
    _submissionTimestamps.push(Date.now());
    trackEvent('waitlist_submit', { source });

    // Never tell someone they joined when nothing was saved.
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      console.error('[Oasix Waitlist] VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not set');
      setStatus('error');
      setErrorMessage('Sign-ups are unavailable right now. Please try again later.');
      return false;
    }

    try {
      const endpoint = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/waitlist`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          email: trimmed,
          source: source
        })
      });

      if (res.ok) {
        _submittedEmails.add(trimmed);
        setStatus('success');
        trackEvent('waitlist_success', { source });
        return true;
      }

      // Handle duplicate email or PostgREST unique constraint error
      const responseData = await res.json().catch(() => ({}));
      if (res.status === 409 || responseData.code === '23505' || (responseData.message && responseData.message.includes('unique'))) {
        // Duplicate: treat as polite success — user is already on the list
        _submittedEmails.add(trimmed);
        setStatus('success');
        trackEvent('waitlist_success', { source, duplicate: true });
        return true;
      }

      setStatus('error');
      setErrorMessage(responseData.message || 'Something went wrong. Please try again.');
      return false;
    } catch (err) {
      console.error('[Oasix Waitlist] Network submission error:', err);
      setStatus('error');
      setErrorMessage('Unable to connect. Please check your connection and try again.');
      return false;
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setErrorMessage('');
  }, []);

  return { submitWaitlist, status, errorMessage, reset };
};

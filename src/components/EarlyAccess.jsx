import React, { useState } from 'react';
import { trackEvent } from '../utils/analytics';
import { WaitlistForm } from './WaitlistForm';

const ROLES = ['Brand team', 'Agency', 'Founder'];

export const EarlyAccess = () => {
  const [role, setRole] = useState('Brand team');

  return (
    <section className="access" id="access">
      <div className="wrap access-grid">
        <div>
          <h2>Log off. We’ve got the feed.</h2>
          <p className="access-lead">Get OASIX for your brand.</p>
          <div className="roles" role="group" aria-label="Team type">
            {ROLES.map((item) => (
              <button
                type="button"
                key={item}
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
          <WaitlistForm id="access-email" source={`landing_${role.toLowerCase().replace(/\s+/g, '_')}`} />
        </div>
        <dl className="facts">
          <div><dt>What happens next</dt><dd>Access opens in small groups. We email you when yours opens.</dd></div>
          <div><dt>What we keep</dt><dd>Your email and team type, so we can contact you about access.</dd></div>
          <div><dt>On this page</dt><dd>We count visits and clicks, without your name or email.</dd></div>
        </dl>
      </div>
    </section>
  );
};

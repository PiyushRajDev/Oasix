import React from 'react';
import { trackEvent } from '../utils/analytics';
import { ReelPreview } from './ReelPreview';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export const Hero = () => (
  <section className="hero" id="hero">
    <div className="container hero-grid">
      <div className="hero-copy">
        <h1>Your social media, <span className="nowrap">on autopilot.</span></h1>
        <p className="lead">
          OASIX watches Instagram for Indian fashion brands. It picks the one post worth answering
          and drafts your reply. You approve it before it goes live.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              trackEvent('hero_cta_click', { cta_location: 'hero' });
              scrollTo('access');
            }}
          >
            Request access
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              trackEvent('hero_secondary_click', { cta_location: 'hero' });
              scrollTo('dossier');
            }}
          >
            See an example
          </button>
        </div>
      </div>
      <ReelPreview />
    </div>
  </section>
);

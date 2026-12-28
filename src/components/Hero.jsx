import React from 'react';
import { WaitlistForm } from './WaitlistForm';

export const Hero = () => (
  <section className="board" id="hero">
    <div className="wrap">
      <p className="board-hindi" lang="hi">आपका सोशल मीडिया, ऑटोपायलट पर</p>
      <h1>Your social media, on autopilot.</h1>
      <div className="board-foot">
        <p className="lead">
          OASIX reads what your buyers post on Reels, Shorts, Reddit and X. It picks the one worth answering and drafts
          your Reel. You approve it.
        </p>
        <WaitlistForm id="hero-email" source="landing_hero" />
      </div>
    </div>
  </section>
);

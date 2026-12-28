import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CASE } from '../data/feed';
import { trackEvent } from '../utils/analytics';
import { useMedia } from '../hooks/useMedia';
import { MotionContext } from '../hooks/motion';
import { Flood } from './Flood';
import { Sky } from './Sky';
import { WaitlistForm } from './WaitlistForm';

const APPS = { reel: 'Reels', short: 'Shorts', reddit: 'Reddit', x: 'X', threads: 'Threads' };
const ramp = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));
const words = (post) => (post.sheet ? post.sheet[0].text : post.text).replace(/\[\[|\]\]/g, '');

/* The logo's O, as a sun. The feed falls into it; scrolling lets it swallow the screen. */
export const Hero = ({ paused, onPause }) => {
  const heroRef = useRef(null);
  const sunRef = useRef(null);
  const copyRef = useRef(null);
  const calmRef = useRef(null);
  const state = useRef({ sun: 300, pull: 0, gulpAt: -1e4 });
  const saidAt = useRef(0);
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const [inView, setInView] = useState(true);
  const [gulp, setGulp] = useState(null);
  const moving = !still && !paused && inView;

  const onSwallow = useCallback((post) => {
    const now = performance.now();
    if (now - saidAt.current < 1500 || state.current.pull > 0.1) return;
    saidAt.current = now;
    setGulp(post);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const sun = sunRef.current;
    const copy = copyRef.current;
    const calm = calmRef.current;

    const update = () => {
      const pin = hero.firstElementChild;
      const room = hero.offsetHeight - pin.offsetHeight;
      const progress = room > 20 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
      const grow = ramp(progress, 0.04, 0.62) ** 1.9;
      const radius = sun.offsetWidth / 2;
      const cover = Math.hypot(pin.offsetWidth, pin.offsetHeight) / 2 / radius + 0.1;
      const scale = 1 + (cover - 1) * grow;
      state.current.sun = radius * scale;
      state.current.pull = ramp(progress, 0, 0.6);
      sun.style.transform = `translate(-50%, -50%) scale(${scale})`;
      sun.style.setProperty('--set', ramp(progress, 0.05, 0.5));
      const leave = ramp(progress, 0.03, 0.2);
      copy.style.opacity = 1 - leave;
      copy.style.scale = 1 - leave * 0.12;
      copy.style.visibility = leave === 1 ? 'hidden' : '';
      if (calm) {
        const arrive = ramp(progress, 0.2, 0.36);
        calm.style.opacity = arrive;
        calm.style.translate = `0 ${(1 - arrive) * 40}px`;
      }
      setInView(progress < 0.98);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [still]);

  return (
    <section className={`hero ${still ? 'hero-still' : ''}`} id="hero" ref={heroRef}>
      <div className="hero-pin">
        <Sky state={state} moving={moving} />
        <MotionContext.Provider value={moving}>
          <Flood state={state} moving={moving} onSwallow={onSwallow} />
        </MotionContext.Provider>

        <div className="sun" ref={sunRef} aria-hidden="true">
          <svg viewBox="0 0 200 200" preserveAspectRatio="none">
            <path d="M-4 137C28 121 62 125 98 138s70 21 106 9v70H-4Z" />
          </svg>
        </div>

        <div className="hero-copy" ref={copyRef}>
          <div className="hero-top">
            <h1>We doomscroll so you don’t have to.</h1>
            <p className="hero-lead">
              <b>Your social media, on autopilot.</b> OASIX reads the noisy feed, finds the one post worth answering and
              drafts your Reel.
            </p>
          </div>
          <WaitlistForm id="hero-email" source="landing_hero" />
          <p className="gulp" aria-hidden="true">
            {gulp && <span key={gulp.id}>Just read on {APPS[gulp.platform]}: “{words(gulp)}”</span>}
          </p>
        </div>

        {!still && <p className="calm" ref={calmRef}>Okay. What was all that about?</p>}

        <div className="hero-bar">
          {CASE.isSample && <p>Sample feed. People and numbers are made up.</p>}
          {!still && (
            <button
              type="button"
              onClick={() => {
                trackEvent('feed_toggle', { paused: !paused });
                onPause(!paused);
              }}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

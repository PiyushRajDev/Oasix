import React, { useEffect, useRef, useState } from 'react';
import { CASE, VERDICTS } from '../data/dossier';
import { PlatformMark } from './BrandIcons';

/* The scan. Every post starts out looking the same. A line passes over them,
   then the verdicts land one at a time, with the kept post last.
   Reduced motion shows the finished state straight away. */

const { posts } = CASE;
const count = (verdict) => posts.filter((post) => post.verdict === verdict).length;

// Reveal order: turned down, then supporting, then the one to act on.
const REVEAL_ORDER = ['no', 'supports', 'act'].flatMap((verdict) =>
  posts.filter((post) => post.verdict === verdict).map((post) => post.id)
);

const SWEEP_MS = 1500;
const STEP_MS = 420;

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const NightField = () => {
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(() => (reducedMotion() ? posts.length : 0));
  const gridRef = useRef(null);
  const done = shown === posts.length;

  useEffect(() => {
    if (started || !gridRef.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setStarted(true),
      { threshold: 0.25 }
    );
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || reducedMotion()) return undefined;
    const timers = REVEAL_ORDER.map((_, i) =>
      setTimeout(() => setShown(i + 1), SWEEP_MS + i * STEP_MS)
    );
    return () => timers.forEach(clearTimeout);
  }, [started, run]);

  const replay = () => {
    setShown(0);
    setRun((n) => n + 1);
  };

  return (
    <section className="scan dark" id="field" aria-label="Sample scan">
      <div className="container">
        <h2>The internet moves faster than your team can watch.</h2>
        <p className="lead">Most of it isn’t worth a reply. OASIX tells you which post is, and why the rest aren’t.</p>

        <div className="scan-bar">
          <p role="status">
            {done
              ? `${count('act')} to act on, ${count('supports')} backs it up, ${count('no')} turned down`
              : `Reading ${posts.length} posts`}
          </p>
          {done && !reducedMotion() && (
            <button type="button" className="text-btn" onClick={replay}>
              Replay
            </button>
          )}
        </div>

        <ul className="scan-grid" ref={gridRef}>
          {started && shown === 0 && <li key={run} className="scan-sweep" aria-hidden="true" />}
          {posts.map((post) => {
            const revealed = REVEAL_ORDER.indexOf(post.id) < shown;
            return (
              <li key={post.id} className={revealed ? `scan-card is-${post.verdict}` : 'scan-card'}>
                <p className="scan-from">
                  <PlatformMark platform="instagram" size={14} />
                  {post.from}
                </p>
                <p className="scan-text">{post.text}</p>
                <p className="scan-stat">{post.format}, {post.stat}</p>
                <p className={revealed ? 'scan-verdict show' : 'scan-verdict'} aria-hidden={!revealed}>
                  <strong>{VERDICTS[post.verdict]}</strong>
                  <span>{post.reason}</span>
                </p>
              </li>
            );
          })}
        </ul>

        <p className="scan-foot">
          {CASE.isSample && <span>Sample posts and numbers.</span>}{' '}
          <a href="#dossier">Open the case</a>
        </p>
      </div>
    </section>
  );
};

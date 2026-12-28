import React, { useEffect, useRef, useState } from 'react';
import { BACKS, CASE, PICK, POSTS, SKIPS } from '../data/feed';
import { trackEvent } from '../utils/analytics';
import { useMedia } from '../hooks/useMedia';
import { MotionContext } from '../hooks/motion';
import { PostCard } from './PostCard';

const DARE = PICK.sheet[0];

/* How far out of place each post starts, so the mess looks the same every time. */
const mess = (index) => ({
  '--mx': `${((index * 97) % 220) - 110}px`,
  '--my': `${((index * 61) % 150) - 75}px`,
  '--mr': `${((index * 47) % 44) - 22}deg`,
  '--md': `${(index % 7) * 45}ms`,
});

/* The same posts from the flood, sorted: one to make, the ones that back it up, the rest. */
export const Sense = ({ paused, onPause }) => {
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const pileRef = useRef(null);
  const [sorted, setSorted] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSorted(true);
      watcher.disconnect();
    }, { rootMargin: '0px 0px -38% 0px' });
    watcher.observe(pileRef.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <section className="sense" id="sense" data-sorted={sorted || still || undefined}>
      <MotionContext.Provider value={!still && !paused}>
        <div className="wrap">
          <div className="sense-head">
            <h2>{POSTS.length} posts in. One worth making.</h2>
            <div>
              <p><b>Brand</b> {CASE.brand}</p>
              <p><b>Goal</b> {CASE.goal}</p>
              {!still && (
                <div className="sense-actions">
                  <button
                    type="button"
                    className="btn btn-line"
                    onClick={() => {
                      trackEvent('sort_toggle', { sorted: !sorted });
                      setSorted(!sorted);
                    }}
                  >
                    {sorted ? 'Mess it up again' : 'Sort it out'}
                  </button>
                  <button type="button" className="text-btn" onClick={() => onPause(!paused)}>{paused ? 'Play clips' : 'Pause clips'}</button>
                </div>
              )}
            </div>
          </div>

          <div className="pile" ref={pileRef}>
            <div className="pick loose" style={mess(3)}>
              <PostCard post={PICK} />
              <div className="pick-say">
                <h3>This one.</h3>
                <p>{PICK.reason}</p>
                <blockquote>{DARE.text.replace(/\[\[|\]\]/g, '')}<cite>{DARE.name}, {DARE.likes} likes</cite></blockquote>
              </div>
            </div>
            <div className="backs">
              <h3>These back it up</h3>
              {BACKS.map((post, index) => (
                <div className="loose" key={post.id} style={mess(index + 5)}>
                  <PostCard post={post} />
                  <p className="reason">{post.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="skips">
          <h3 className="wrap">We scrolled past these. Here’s why.</h3>
          <ul className="strip" tabIndex={0} aria-label="Posts OASIX skipped">
            {SKIPS.map((post, index) => (
              <li className="loose" key={post.id} style={mess(index + 11)}>
                <p className="reason">{post.reason}</p>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      </MotionContext.Provider>
    </section>
  );
};

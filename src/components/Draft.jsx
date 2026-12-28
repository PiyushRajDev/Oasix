import React, { useEffect, useRef, useState } from 'react';
import { CASE, DRAFT } from '../data/feed';
import { trackEvent } from '../utils/analytics';
import { useMedia } from '../hooks/useMedia';
import { MotionContext } from '../hooks/motion';
import { Clip, Icon } from './PostCard';

const SHOT_MS = 2900;

const NOTES = {
  waiting: 'Nothing goes live until you approve it.',
  approved: 'Approved. This is the point where it would go live on your account.',
  changes: 'Sent back. You’d get a new draft, and nothing goes live.',
};

export const Draft = () => {
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const reelRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [shot, setShot] = useState(0);
  const [choice, setChoice] = useState('waiting');
  const playing = !still && !paused && inView;

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    watcher.observe(reelRef.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setShot((value) => (value + 1) % DRAFT.shots.length), SHOT_MS);
    return () => clearTimeout(timer);
  }, [playing, shot]);

  const decide = (value) => {
    trackEvent('case_approval', { choice: value });
    setChoice(value);
  };

  return (
    <section className="draft" id="draft">
      <div className="wrap">
        <div className="draft-grid" data-choice={choice}>
          <div className="draft-reel">
            <MotionContext.Provider value={playing}>
              <div className="reel" ref={reelRef} data-playing={playing || undefined}>
                {DRAFT.shots.map((item, index) => (
                  <div className="reel-shot" key={item.id} data-on={index === shot || undefined} aria-hidden={index !== shot}>
                    <Clip name={item.id} />
                    <p>{item.line}</p>
                  </div>
                ))}
                <div className="reel-bars" aria-hidden="true">
                  {DRAFT.shots.map((item, index) => (
                    <i key={item.id} data-state={index < shot ? 'past' : index === shot ? 'now' : 'next'} />
                  ))}
                </div>
                {choice === 'approved' && <span className="stamp" aria-hidden="true">you said yes</span>}
                <div className="vid-rail" aria-hidden="true">
                  <Icon name="heart" size={24} /><Icon name="comment" size={24} /><Icon name="send" size={24} />
                </div>
              </div>
            </MotionContext.Provider>
            <div className="reel-under">
              <p>Mocked up with stock clips. You film the real one.</p>
              {!still && (
                <button type="button" className="text-btn" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
              )}
            </div>
          </div>

          <div className="draft-body">
            <h2>{DRAFT.decision}</h2>
            <dl className="why">
              {DRAFT.why.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>

            <h3>Shots</h3>
            <ol className="shots">
              {DRAFT.shots.map((item, index) => (
                <li key={item.id}>
                  <button type="button" aria-pressed={index === shot} onClick={() => { setShot(index); setPaused(true); }}>
                    <span>{item.time}</span><b>{item.line}</b><span>{item.shot}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="words">
              <div><h3>Caption</h3>{DRAFT.caption.map((line) => <p key={line}>{line}</p>)}</div>
              <div><h3>Reply to the top comment</h3><p>{DRAFT.reply}</p></div>
            </div>
          </div>

          <div className="stub">
            <div>
              <p className="stub-note" role="status">{NOTES[choice]}</p>
              <p className="stub-rule">{DRAFT.condition}</p>
            </div>
            <div className="stub-actions">
              {choice === 'waiting' ? (
                <>
                  <button type="button" className="btn" onClick={() => decide('approved')}>Approve</button>
                  <button type="button" className="btn btn-line" onClick={() => decide('changes')}>Ask for changes</button>
                </>
              ) : (
                <button type="button" className="btn btn-line" onClick={() => setChoice('waiting')}>Undo</button>
              )}
            </div>
          </div>
        </div>
        {CASE.isSample && <p className="draft-note">Sample case. The brand and the numbers are made up.</p>}
      </div>
    </section>
  );
};

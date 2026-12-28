import React, { useEffect, useRef, useState } from 'react';
import { CASE, DRAFT, postById } from '../data/feed';
import { trackEvent } from '../utils/analytics';
import { useMedia } from '../hooks/useMedia';
import { Icon } from './PostCard';
import { Storyboard } from './Storyboard';

const SHOT_MS = 3200;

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
  const source = postById(DRAFT.postId);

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
        <h2>The confirmed post becomes your Reel.</h2>
        <p className="lead">{source.reason} So OASIX drafts the answer.</p>

        <div className="ticket" data-choice={choice}>
          <div className="ticket-reel">
              <div className="reel" ref={reelRef} data-playing={playing || undefined}>
                {DRAFT.shots.map((item, index) => (
                  <div className="reel-shot" key={item.id} data-on={index === shot || undefined} aria-hidden={index !== shot}>
                    <Storyboard shot={item} moving={playing} />
                    <p>{item.line}</p>
                  </div>
                ))}
                <div className="reel-bars" aria-hidden="true">
                  {DRAFT.shots.map((item, index) => (
                    <i key={item.id} data-state={index < shot ? 'past' : index === shot ? 'now' : 'next'} />
                  ))}
                </div>
                <div className="vid-rail" aria-hidden="true">
                  <Icon name="heart" size={24} /><Icon name="comment" size={24} /><Icon name="send" size={24} />
                </div>
              </div>
            <div className="reel-under">
              <p>Storyboard. You film the real one.</p>
              {!still && (
                <button type="button" className="text-btn" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
              )}
            </div>
          </div>

          <div className="ticket-body">
            <h3>{DRAFT.decision}</h3>
            <dl className="why">
              {DRAFT.why.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>

            <h4>Shots</h4>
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
              <div><h4>Caption</h4>{DRAFT.caption.map((line) => <p key={line}>{line}</p>)}</div>
              <div><h4>Reply to the top comment</h4><p>{DRAFT.reply}</p></div>
            </div>
          </div>

          <div className="ticket-stub">
            <div>
              <p className="stub-note" role="status">{NOTES[choice]}</p>
              <p className="stub-rule">{DRAFT.condition}</p>
            </div>
            <div className="stub-actions">
              {choice === 'waiting' ? (
                <>
                  <button type="button" className="btn btn-go" onClick={() => decide('approved')}>Approve</button>
                  <button type="button" className="btn btn-plain" onClick={() => decide('changes')}>Ask for changes</button>
                </>
              ) : (
                <button type="button" className="btn btn-plain" onClick={() => setChoice('waiting')}>Undo</button>
              )}
            </div>
            {choice === 'approved' && <span className="stamp" aria-hidden="true">Approved by you</span>}
          </div>
        </div>
        {CASE.isSample && <p className="draft-note">Sample case. The brand and the numbers are made up.</p>}
      </div>
    </section>
  );
};

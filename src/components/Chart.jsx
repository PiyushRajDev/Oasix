import React, { useState } from 'react';
import { CASE, PLATFORMS, POSTS, VERDICTS, postById } from '../data/feed';
import { trackEvent } from '../utils/analytics';
import { useMedia } from '../hooks/useMedia';
import { MotionContext } from '../hooks/motion';
import { PostCard } from './PostCard';

const Detail = ({ post }) => (
  <div className="detail" data-state="done" key={post.id}>
    <PostCard post={post} />
    <p className="detail-why"><b>{VERDICTS[post.verdict].plain}.</b> {post.reason}</p>
  </div>
);

export const Chart = ({ reading, paused }) => {
  const wide = useMedia('(min-width: 960px)');
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const [open, setOpen] = useState('wash');
  // On wide screens the viewer follows the train until a row is picked.
  const [following, setFollowing] = useState(true);
  const shown = following ? reading : open ?? 'wash';

  // The row whose post has just cleared the gate prints its status again.
  const [gate, setGate] = useState({ now: reading, cleared: null });
  if (gate.now !== reading) setGate({ now: reading, cleared: gate.now });

  const choose = (id) => {
    trackEvent('chart_open', { post: id });
    setOpen(!wide && open === id ? null : id);
    setFollowing(false);
  };

  return (
    <section className="chart" id="chart">
      <div className="wrap">
        <h2>Twelve posts in. One confirmed.</h2>
        <p className="lead">Every post gets a status and a reason. Open any row to see the post itself.</p>

        <MotionContext.Provider value={!still && !paused}>
          <div className="chart-grid">
            <div className="sheet-paper">
              <dl className="chart-head">
                <div><dt>Prepared for</dt><dd>{CASE.brand}{CASE.isSample && ' (sample)'}</dd></div>
                <div><dt>Goal</dt><dd>{CASE.goal}</dd></div>
              </dl>
              <p className="cols" aria-hidden="true"><span>No.</span><span>Post</span><span className="col-reason">Reason</span><span>Status</span></p>
              <ol className="rows">
                {POSTS.map((post, index) => (
                  <li key={post.id} className={`row row-is-${post.verdict}`} data-reading={(reading === post.id && !still) || undefined}>
                    <button
                      type="button"
                      aria-expanded={wide ? undefined : open === post.id}
                      aria-pressed={wide ? shown === post.id : undefined}
                      onClick={() => choose(post.id)}
                    >
                      <span className="row-num">{index + 1}</span>
                      <span className="row-post"><b>{post.topic}</b><span>{PLATFORMS[post.platform]}</span></span>
                      <span className="row-reason">{post.reason}</span>
                      {reading === post.id && !still ? (
                        <span className="row-status row-now">Reading…</span>
                      ) : (
                        <span className={`row-status status-${post.verdict} ${gate.cleared === post.id ? 'row-printed' : ''}`}>
                          {VERDICTS[post.verdict].label}
                        </span>
                      )}
                    </button>
                    {!wide && open === post.id && <Detail post={post} />}
                  </li>
                ))}
              </ol>
            </div>
            {wide && (
              <aside className="viewer" aria-label="The post itself">
                <Detail post={postById(shown)} />
                <p className="viewer-foot">
                  {following ? (
                    'Showing the post being read. Pick a row to hold one.'
                  ) : (
                    <button type="button" className="text-btn" onClick={() => setFollowing(true)}>Follow the train again</button>
                  )}
                </p>
              </aside>
            )}
          </div>
        </MotionContext.Provider>
      </div>
    </section>
  );
};

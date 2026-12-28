import React, { useState } from 'react';
import { CASE, postById } from '../data/dossier';
import { trackEvent } from '../utils/analytics';
import { PlatformMark } from './BrandIcons';
import { ReelFrame } from './ReelPreview';

/* The case file: what it saw, what it decided, what it made, what it refused. */

const SourcePost = ({ post, comment }) => (
  <article className="source">
    <p className="source-from">
      <PlatformMark platform="instagram" size={16} />
      {post.from}
    </p>
    <p className="source-text">{post.text}</p>
    <p className="source-stat">{post.format}, {post.stat}</p>
    {comment && (
      <p className="source-comment">
        <span>Top comment</span>
        <q>{comment}</q>
      </p>
    )}
    {post.url && (
      <a href={post.url} target="_blank" rel="noreferrer">View on Instagram</a>
    )}
  </article>
);

const APPROVAL_NOTE = {
  waiting: 'Nothing goes live until you approve it.',
  approved: 'Approved. This is the point where it would go live on your account.',
  changes: 'Sent back. You’d get a new draft, and nothing goes live.',
};

export const Dossier = () => {
  const [approval, setApproval] = useState('waiting');
  const decide = (value) => {
    setApproval(value);
    trackEvent('case_approval', { choice: value });
  };

  const source = postById('wash');
  const support = postById('care');
  const { passed } = CASE;

  return (
    <section className="case" id="dossier">
      <div className="container">
        <h2>Not another dashboard. A finished post.</h2>
        <p className="lead">
          {CASE.isSample
            ? 'A sample case. The brand, posts and numbers are made up to show what you’d get.'
            : 'One real case, from the post it found to the post it made.'}
        </p>

        <dl className="case-goal">
          <div><dt>Brand</dt><dd>{CASE.brand}</dd></div>
          <div><dt>Goal</dt><dd>{CASE.goal}</dd></div>
        </dl>

        <div className="case-row">
          <h3>What it saw</h3>
          <div className="case-sources">
            <SourcePost post={source} comment={CASE.topComment} />
            <SourcePost post={support} />
          </div>
        </div>

        <div className="case-row">
          <h3>What it decided</h3>
          <div>
            <p className="case-decision">{CASE.decision}</p>
            <dl className="case-why">
              {CASE.why.map(([label, text]) => (
                <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <p className="case-condition">{CASE.condition}</p>
          </div>
        </div>

        <div className="case-row">
          <h3>What it made</h3>
          <div>
            <ol className="frames">
              {CASE.frames.map((frame) => (
                <li key={frame.id}>
                  <ReelFrame frame={frame} />
                  <p><strong>{frame.time}</strong> {frame.shot}</p>
                </li>
              ))}
            </ol>
            <div className="case-copy">
              <div>
                <h4>Caption</h4>
                {CASE.caption.map((line) => <p key={line}>{line}</p>)}
              </div>
              <div>
                <h4>Reply to the comment</h4>
                <p>{CASE.reply}</p>
              </div>
            </div>
            <div className="approve">
              <p role="status">{APPROVAL_NOTE[approval]}</p>
              <div className="approve-actions">
                {approval === 'waiting' ? (
                  <>
                    <button type="button" className="btn btn-primary" onClick={() => decide('approved')}>Approve</button>
                    <button type="button" className="btn btn-secondary" onClick={() => decide('changes')}>Ask for changes</button>
                  </>
                ) : (
                  <button type="button" className="btn btn-secondary" onClick={() => setApproval('waiting')}>Start again</button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="case-row">
          <h3>What it turned down</h3>
          <div className="passed">
            <p className="passed-title">{passed.title}</p>
            <dl>
              <div><dt>For</dt><dd>{passed.pro}</dd></div>
              <div><dt>Against</dt><dd>{passed.con}</dd></div>
            </dl>
            <p className="passed-call">{passed.call}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

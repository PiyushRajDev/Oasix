import React from 'react';

/* The sun's path over a day's scrolling. */
const STEPS = [
  ['It scrolls', 'Reels, Shorts, Threads, Reddit and X, comments included.'],
  ['It sorts', 'One post worth answering, with the reasons. Some days, none.'],
  ['It drafts', 'The hook, shots, caption and reply, ready to film.'],
  ['You approve', 'Or send it back. Nothing goes live without your yes.'],
  ['It learns', 'Saves, comments and your edits shape the next pick.'],
];

export const Steps = () => (
  <section className="steps" id="how">
    <div className="wrap">
      <h2>It scrolls. You sleep.</h2>
      <ol className="arc">
        {STEPS.map(([title, text], index) => (
          <li key={title} data-you={title === 'You approve' || undefined} style={{ '--i': index }}>
            <i aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

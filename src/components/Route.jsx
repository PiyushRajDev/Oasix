import React from 'react';

const STOPS = [
  ['It reads', 'Reels, Shorts, Reddit and X posts in your category, comments included.'],
  ['It picks', 'One post worth answering, with the reasons. Some days, none.'],
  ['It drafts', 'The hook, shots, caption and reply, ready to film.'],
  ['You approve', 'Or send it back. Nothing goes live without your yes.'],
  ['It learns', 'Saves, comments and your edits shape the next pick.'],
];

export const Route = () => (
  <section className="route" id="how">
    <div className="wrap">
      <h2>Nothing leaves without your signal.</h2>
      <ol className="stops">
        {STOPS.map(([title, text]) => (
          <li key={title} className={title === 'You approve' ? 'stop-you' : undefined}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

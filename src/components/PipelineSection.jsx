import React from 'react';

const STEPS = [
  ['It watches', 'Instagram posts and comments in your category.'],
  ['It picks', 'One post worth answering, with the reasons. Some days, none.'],
  ['It drafts', 'The hook, shots, caption and reply, ready to film or post.'],
  ['You approve', 'Or send it back. Nothing goes live without your yes.'],
  ['It learns', 'Saves, comments and your edits shape the next pick.'],
];

export const PipelineSection = () => (
  <section className="how dark" id="how">
    <div className="container">
      <h2>How it works</h2>
      <ol className="steps">
        {STEPS.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

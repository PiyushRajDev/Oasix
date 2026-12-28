import React, { useEffect, useState } from 'react';
import { CASE } from '../data/dossier';

const INDIGO = '#2B3A67';
const FRAME_MS = 2600;

const Kurta = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M31 6 17 13 2 54l13 6 10-22-5 76h50l-5-76 10 22 13-6L73 13 59 6q-14 13-28 0Z"
      fill={INDIGO}
    />
    <path d="M45 13v30" stroke="#F4EFE6" strokeWidth="1.6" />
    {[52, 66, 80, 94].map((row, i) =>
      [30, 40, 50, 60].map((col) => (
        <path
          key={`${row}-${col}`}
          d={`M${col + (i % 2 ? 2 : -2)} ${row - 3}l2.4 3-2.4 3-2.4-3Z`}
          fill="#F4EFE6"
        />
      ))
    )}
    <path d="M20.5 107h49" stroke="#E8A23B" strokeWidth="3" />
  </g>
);

const Bucket = ({ children }) => (
  <g>
    <ellipse cx="90" cy="212" rx="58" ry="13" fill="#D5E4E6" />
    {children}
    <path d="M32 212q0 13 58 13t58-13l-11 74q-2 10-47 10t-47-10Z" fill="#FFFDF8" />
    <path d="M32 212q0 13 58 13t58-13" fill="none" stroke="#CFC5B4" strokeWidth="2" />
  </g>
);

const SCENES = {
  hook: (
    <>
      <rect width="180" height="320" fill="#E8A23B" />
      <Bucket />
      <Kurta x={41} y={76} scale={1.08} />
    </>
  ),
  wash: (
    <>
      <rect width="180" height="320" fill="#C98A5B" />
      <Bucket>
        <path d="M52 210q8-32 30-24t26 24Z" fill={INDIGO} />
        <path d="M92 211q12-26 27-17t12 17Z" fill="#FFFDF8" />
        <path d="M46 214q20-6 40 0t46 0" fill="none" stroke="#fff" strokeWidth="2.5" />
      </Bucket>
      {[[64, 178, 7], [82, 166, 10], [104, 174, 8], [120, 184, 6], [94, 146, 5], [74, 150, 4]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#FFFDF8" opacity="0.85" />
      ))}
    </>
  ),
  lift: (
    <>
      <rect width="180" height="320" fill="#EBE4D6" />
      <Bucket>
        <path d="M54 212q18-6 36 0t36 0" fill="none" stroke="#fff" strokeWidth="2.5" />
      </Bucket>
      <Kurta x={43} y={70} scale={1.04} />
      <path d="M74 196v8M90 194v12M106 196v8" stroke="#7FA9AE" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  line: (
    <>
      <rect width="180" height="320" fill="#B9CFC9" />
      <path d="M0 108q90 14 180 0" fill="none" stroke="#1A1412" strokeWidth="2" />
      <Kurta x={8} y={106} scale={1.02} />
      <path d="M112 113h50v128q-12 7-25 0t-25 0Z" fill="#FFFDF8" />
      <path d="M112 232q13-7 25 0t25 0" fill="none" stroke="#E8A23B" strokeWidth="3" />
    </>
  ),
};

/* One storyboard frame: drawing plus the on-screen line. */
export const ReelFrame = ({ frame }) => (
  <div className="reel-frame">
    <svg viewBox="0 0 180 320" role="img" aria-label={frame.shot} preserveAspectRatio="xMidYMid slice">
      {SCENES[frame.id]}
    </svg>
    <p className="reel-line">{frame.line}</p>
  </div>
);

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The drafted post, playing through its frames. */
export const ReelPreview = () => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const { frames } = CASE;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % frames.length), FRAME_MS);
    return () => clearInterval(timer);
  }, [playing, frames.length]);

  return (
    <figure className="reel">
      <div className="reel-screen">
        <div className="reel-bars">
          {frames.map((frame, i) => (
            <button
              key={frame.id}
              type="button"
              className={i <= index ? 'reel-bar on' : 'reel-bar'}
              aria-label={`Show ${frame.time}: ${frame.shot}`}
              aria-current={i === index}
              onClick={() => {
                setPlaying(false);
                setIndex(i);
              }}
            />
          ))}
        </div>
        <ReelFrame frame={frames[index]} />
        <button type="button" className="reel-toggle" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <figcaption>
        <span className="reel-label">Sample draft</span>
        <span className="reel-asks">A customer asked:</span>
        <q>{CASE.topComment}</q>
        <span className="reel-status">Waiting for your approval</span>
      </figcaption>
    </figure>
  );
};

import React from 'react';

const INDIGO = '#22357A';

const Kurta = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M31 6 17 13 2 54l13 6 10-22-5 76h50l-5-76 10 22 13-6L73 13 59 6q-14 13-28 0Z"
      fill={INDIGO}
    />
    <path d="M45 13v30" stroke="#FFFFFF" strokeWidth="1.6" />
    {[52, 66, 80, 94].map((row, i) =>
      [30, 40, 50, 60].map((col) => (
        <path
          key={`${row}-${col}`}
          d={`M${col + (i % 2 ? 2 : -2)} ${row - 3}l2.4 3-2.4 3-2.4-3Z`}
          fill="#FFFFFF"
        />
      ))
    )}
    <path d="M20.5 107h49" stroke="#F9C80E" strokeWidth="3" />
  </g>
);

const Bucket = ({ children }) => (
  <g>
    <ellipse cx="90" cy="212" rx="58" ry="13" fill="#D5E4E6" />
    {children}
    <path d="M32 212q0 13 58 13t58-13l-11 74q-2 10-47 10t-47-10Z" fill="#FFFFFF" />
    <path d="M32 212q0 13 58 13t58-13" fill="none" stroke="#AEBBB0" strokeWidth="2" />
  </g>
);

const SCENES = {
  hook: (
    <>
      <rect width="180" height="320" fill="#F9C80E" />
      <Bucket />
      <Kurta x={41} y={76} scale={1.08} />
    </>
  ),
  wash: (
    <>
      <rect width="180" height="320" fill="#3E74C4" />
      <Bucket>
        <path d="M52 210q8-32 30-24t26 24Z" fill={INDIGO} />
        <path d="M92 211q12-26 27-17t12 17Z" fill="#FFFFFF" />
        <path d="M46 214q20-6 40 0t46 0" fill="none" stroke="#fff" strokeWidth="2.5" />
      </Bucket>
      {[[64, 178, 7], [82, 166, 10], [104, 174, 8], [120, 184, 6], [94, 146, 5], [74, 150, 4]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.85" />
      ))}
    </>
  ),
  lift: (
    <>
      <rect width="180" height="320" fill="#E1EEDB" />
      <Bucket>
        <path d="M54 212q18-6 36 0t36 0" fill="none" stroke="#fff" strokeWidth="2.5" />
      </Bucket>
      <Kurta x={43} y={70} scale={1.04} />
      <path d="M74 196v8M90 194v12M106 196v8" stroke="#7FA9AE" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  line: (
    <>
      <rect width="180" height="320" fill="#F3A9A0" />
      <path d="M0 108q90 14 180 0" fill="none" stroke="#14130F" strokeWidth="2" />
      <Kurta x={8} y={106} scale={1.02} />
      <path d="M112 113h50v128q-12 7-25 0t-25 0Z" fill="#FFFFFF" />
      <path d="M112 232q13-7 25 0t25 0" fill="none" stroke="#F9C80E" strokeWidth="3" />
    </>
  ),
};

/* A drawn stand-in for a shot the brand still has to film. */
export const Storyboard = ({ shot, moving }) => (
  <svg
    className={`media ${moving ? 'media-drift' : ''}`}
    viewBox="0 0 180 320"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label={shot.shot}
  >
    {SCENES[shot.id]}
  </svg>
);

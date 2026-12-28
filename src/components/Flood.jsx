import React, { memo, useEffect, useRef } from 'react';
import { NOISE, POSTS } from '../data/feed';
import { PostCard } from './PostCard';

const LIFE = 7.5; // seconds from flashing up to being swallowed

/* Posts and stray comments, shuffled together. */
const BITS = POSTS.flatMap((post, index) => (index % 2 || !NOISE[index / 2] ? [{ post }] : [{ post }, { noise: NOISE[index / 2] }]));

const Bits = memo(() => BITS.map((bit, index) => (
  <div className={bit.post ? 'bit' : 'bit bit-noise'} key={index}>
    {bit.post ? <PostCard post={bit.post} /> : <span>{bit.noise}</span>}
  </div>
)));
Bits.displayName = 'Bits';

const fract = (n) => n - Math.floor(n);

/* Everything the internet is shouting, falling into the sun.
   A post flashes up near the edge, holds long enough to read, then drops in. */
export const Flood = ({ state, moving, onSwallow }) => {
  const ref = useRef(null);
  const bits = useRef(null);

  useEffect(() => {
    const box = ref.current;
    let width = 0;
    let height = 0;
    let turn = 0;

    /* Where a post appears: mostly beside the sun on wide screens, above and below it on tall ones. */
    const place = (bit) => {
      turn += 1;
      const along = fract(turn * 0.618) - 0.5;
      const depth = fract(turn * 0.377);
      const side = turn % 2 ? 1 : -1;
      const wide = width > height;
      const beside = wide ? turn % 5 !== 0 : turn % 7 === 0;
      bit.x = beside ? side * width * (0.35 + depth * 0.13) : along * width * 0.95;
      bit.y = beside ? along * height * 0.94 : side * height * (0.36 + depth * 0.12);
      bit.tilt = (fract(turn * 0.733) - 0.5) * 22;
      bit.spin = side * (0.5 + depth);
      bit.el.style.zIndex = turn % 900;
    };

    if (!bits.current) {
      bits.current = [...box.children].map((el, index) => ({ el, age: fract(index * 0.618) }));
    }
    const measure = () => {
      width = box.clientWidth;
      height = box.clientHeight;
      bits.current.forEach((bit) => place(bit));
    };

    const paint = () => {
      const { sun, pull } = state.current;
      const size = width < 700 ? 0.66 : Math.min(0.86, 0.5 + width / 4200);
      for (const bit of bits.current) {
        const fall = bit.age ** 3.2;
        const angle = Math.atan2(bit.y, bit.x) + bit.spin * fall;
        const from = Math.hypot(bit.x, bit.y);
        const reach = from + (sun * 0.72 - from) * fall;
        const pop = Math.max(0, 1 - bit.age * 26);
        const scale = size * (1 - fall * 0.9) * (1 + pop * 0.3);
        bit.el.style.transform =
          `translate(-50%, -50%) translate3d(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px, 0) ` +
          `rotate(${bit.tilt + bit.spin * fall * 70}deg) scale(${scale})`;
        bit.el.style.opacity = pull > 0.55 && bit.age < 0.3 ? 0 : 1;
        bit.el.toggleAttribute('data-flash', pop > 0);
      }
    };

    const resize = new ResizeObserver(() => {
      measure();
      paint();
    });
    resize.observe(box);

    let frame = 0;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { pull } = state.current;
      for (const bit of bits.current) {
        if (bit.age >= 1) {
          if (pull > 0.55) continue; // the sun has closed over them
          bit.age = 0;
          place(bit);
        }
        bit.age = Math.min(1, bit.age + (dt / LIFE) * (1 + pull * 7));
        if (bit.age === 1) {
          state.current.gulpAt = now;
          const post = BITS[bits.current.indexOf(bit)].post;
          if (post) onSwallow(post);
        }
      }
      paint();
      frame = requestAnimationFrame(step);
    };
    if (moving) frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [moving, onSwallow, state]);

  return <div className="flood" ref={ref} aria-hidden="true"><Bits /></div>;
};

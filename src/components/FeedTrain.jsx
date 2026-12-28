import React, { memo, useEffect, useRef, useState } from 'react';
import { CASE, COMMENTS, PLATFORMS, POSTS, VERDICTS, postById } from '../data/feed';
import { trackEvent } from '../utils/analytics';
import { useMedia } from '../hooks/useMedia';
import { MotionContext } from '../hooks/motion';
import { AppMark, PostCard, Text } from './PostCard';

const FAST = 420; // px per second between posts
const SLOW = 84; // while a post is under the gate
const HOLD = 1.8; // seconds the first posts stand still, so a visitor can read them
const STREAM = 210; // the comments above, which never slow down

const CARS = POSTS.reduce((cars, post) => {
  if (post.stack) cars.at(-1).push(post);
  else cars.push([post]);
  return cars;
}, []);

/* The words OASIX picked out, or the whole line if nothing was marked. */
const found = (post) => {
  const text = post.sheet ? post.sheet[0].text : post.text;
  return text.match(/\[\[(.*?)\]\]/)?.[1] ?? text;
};

const Car = memo(({ posts, hidden }) => (
  <li className="car" aria-hidden={hidden || undefined}>
    {posts.map((post) => (
      <div className="seat" key={post.id} data-id={post.id}>
        <p className="slip"><b className={`tag tag-${post.verdict}`}>{VERDICTS[post.verdict].label}</b> {post.reason}</p>
        <PostCard post={post} />
      </div>
    ))}
  </li>
));
Car.displayName = 'Car';

const Stream = memo(({ copies }) => (
  <>
    {Array.from({ length: copies }, (_, copy) =>
      COMMENTS.map((comment) => (
        <li key={`${copy}-${comment.name}`} className="say post" aria-hidden={copy > 0 || undefined}>
          <AppMark platform={comment.platform} />
          <b>{comment.name}</b>
          <span><Text>{comment.text}</Text></span>
        </li>
      ))
    )}
  </>
));
Stream.displayName = 'Stream';

/* Posts roll through a reading gate. Each one is marked as it passes and
   leaves with its status. `onRead` tells the chart which post is at the gate. */
export const FeedTrain = ({ reading, onRead, paused, onPause }) => {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const streamRef = useRef(null);
  const offsetRef = useRef({ posts: null, stream: 0, held: 0 });
  const [inView, setInView] = useState(true);
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const moving = !still && !paused && inView;

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '1500px 0px 0px', // keep reading while the chart below is on screen
    });
    watcher.observe(stageRef.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (still) return undefined;
    const stage = stageRef.current;
    const track = trackRef.current;
    const stream = streamRef.current;
    const offset = offsetRef.current;
    const cars = [...track.children].map((el) => ({ el, seats: [...el.children] }));
    const says = [...stream.children].map((el) => ({ el }));
    let period = 1;
    let streamPeriod = 1;
    let gate = 0;
    let frame = 0;
    let last = 0;
    let current = null;

    const measure = () => {
      for (const item of [...cars, ...says]) {
        item.left = item.el.offsetLeft;
        item.width = item.el.offsetWidth;
      }
      period = cars[CARS.length].left - cars[0].left;
      streamPeriod = says[COMMENTS.length].left - says[0].left;
      gate = stage.clientWidth * (stage.clientWidth < 700 ? 0.68 : 0.4);
    };

    const paint = () => {
      track.style.transform = `translate3d(${-offset.posts}px,0,0)`;
      stream.style.transform = `translate3d(${-offset.stream}px,0,0)`;
      let atGate = null;
      for (const { left, width, seats } of cars) {
        const passed = (gate - left + offset.posts) / width;
        seats.forEach((seat, index) => {
          // Posts sharing a car are read one after the other.
          const progress = passed * seats.length - index;
          const state = progress <= 0 ? 'ahead' : progress >= 1 ? 'done' : 'reading';
          if (seat.dataset.state !== state) seat.dataset.state = state;
          if (state === 'reading') {
            atGate = seat.dataset.id;
            seat.toggleAttribute('data-found', progress > 0.35);
          }
        });
      }
      for (const { el, left, width } of says) {
        el.toggleAttribute('data-found', gate - left + offset.stream > width * 0.4);
      }
      if (atGate && atGate !== current) {
        current = atGate;
        onRead(atGate);
      }
      return Boolean(atGate);
    };

    let speed = 0;
    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const busy = paint();
      offset.held += dt;
      const target = offset.held < HOLD ? 0 : busy ? SLOW : FAST;
      speed += (target - speed) * Math.min(dt * 7, 1);
      offset.posts = (offset.posts + speed * dt) % period;
      offset.stream = (offset.stream + STREAM * dt) % streamPeriod;
      frame = requestAnimationFrame(step);
    };

    measure();
    if (offset.posts === null) {
      // Open mid-read: one post done, the next one entering the gate.
      const next = cars[1];
      offset.posts = (((next.left + next.width * 0.04 - gate) % period) + period) % period;
    }
    paint();
    const resize = new ResizeObserver(() => {
      measure();
      paint();
    });
    resize.observe(stage);
    if (moving) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [still, moving, onRead]);

  const post = postById(reading);
  const number = POSTS.indexOf(post) + 1;

  return (
    <div className="feed" id="feed">
      <div className="led">
        <div className="wrap led-inner">
          <p className="led-line" key={post.id}>
            <b>{PLATFORMS[post.platform]}</b>
            <span>“{found(post)}”</span>
          </p>
          <p className="led-count">{CASE.isSample ? 'Sample posts' : 'Posts'}, {still ? `all ${POSTS.length} read` : `${number} of ${POSTS.length}`}</p>
          {!still && (
            <button
              type="button"
              className="led-btn"
              onClick={() => {
                trackEvent('feed_toggle', { paused: !paused });
                onPause(!paused);
              }}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
      </div>

      <MotionContext.Provider value={moving}>
        <div
          className={`stage ${still ? 'stage-still' : ''}`}
          ref={stageRef}
          role="region"
          aria-label="Sample posts being read by OASIX"
          tabIndex={still ? 0 : undefined}
        >
          {!still && <div className="gate" aria-hidden="true" />}
          <ul className="stream" ref={streamRef} aria-label="Comments"><Stream copies={still ? 1 : 2} /></ul>
          <ul className="track" ref={trackRef} aria-label="Posts">
            {CARS.map((posts) => <Car key={posts[0].id} posts={posts} />)}
            {!still && CARS.map((posts) => <Car key={`${posts[0].id}-2`} posts={posts} hidden />)}
          </ul>
          {!still && <div className="beam" aria-hidden="true" />}
        </div>
      </MotionContext.Provider>

      {CASE.isSample && (
        <p className="wrap feed-note">Sample feed. The people, handles and numbers are made up.</p>
      )}
    </div>
  );
};

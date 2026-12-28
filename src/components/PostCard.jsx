import React, { memo, useContext, useEffect, useRef } from 'react';
import { RedditGlyph, XGlyph } from './BrandIcons';
import { MotionContext } from '../hooks/motion';

const PATHS = {
  heart: 'M12 20.5S3.5 15.6 3.5 9.3A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.5 2.4c0 6.3-8.5 11.2-8.5 11.2Z',
  comment: 'M20.5 11.6a8.2 8.2 0 0 1-12 7.3L3.6 20.4l1.6-4.7a8.2 8.2 0 1 1 15.3-4.1Z',
  send: 'M21 3.5 10.2 14.3M21 3.5l-6.6 17-4.2-6.2L4 10.1 21 3.5Z',
  repost: 'M7 5 3.5 8.5M7 5l3.5 3.5M7 5v11a2 2 0 0 0 2 2h4M17 19l3.5-3.5M17 19l-3.5-3.5M17 19V8a2 2 0 0 0-2-2h-4',
  views: 'M5 20v-7M10 20V4M15 20v-9M20 20V8',
  save: 'M6 3.5h12v17l-6-4.6-6 4.6v-17Z',
  up: 'M12 4 4.5 12.5H9V20h6v-7.5h4.5L12 4Z',
  down: 'M12 20l7.5-8.5H15V4H9v7.5H4.5L12 20Z',
  share: 'M13.5 5.5 20.5 12l-7 6.5V14.5c-5 0-8 1.5-10 4.5 0.5-5 3.5-9 10-9.5V5.5Z',
  thumb: 'M7.5 10.5v9.5H4v-9.5h3.5ZM7.5 10.5 11.5 3.5c1.6 0 2.5 1.2 2.2 2.7L13 9.5h5.2c1.4 0 2.3 1.3 1.9 2.6l-2 6.4A2 2 0 0 1 16.2 20H7.5',
  music: 'M9 18.5V6l10-2v11.5M9 18.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  camera: 'M4 7.5h3.5L9 5h6l1.5 2.5H20v11.5H4V7.5ZM12 16.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20.5 20.5',
};

export const Icon = ({ name, size = 20, fill = false, flip = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={flip ? { transform: 'rotate(180deg)' } : undefined}
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

const Dots = ({ vertical = false }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {[5, 12, 19].map((n) => <circle key={n} cx={vertical ? 12 : n} cy={vertical ? n : 12} r="1.9" />)}
  </svg>
);

/* A looping clip that only plays while it is on screen and motion is allowed. */
export const Clip = ({ name, className = '' }) => {
  const ref = useRef(null);
  const moving = useContext(MotionContext);

  useEffect(() => {
    const video = ref.current;
    if (!moving) {
      video.pause();
      return undefined;
    }
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    watcher.observe(video);
    return () => watcher.disconnect();
  }, [moving]);

  return (
    <video
      ref={ref}
      className={`media ${className}`}
      src={`/feed/${name}.mp4`}
      poster={`/feed/${name}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
};

/* Turns [[words]] into the part that gets marked when the post is read. */
export const Text = ({ children }) =>
  children.split(/(\[\[.*?\]\])/).map((part, index) =>
    part.startsWith('[[') ? <mark key={index}>{part.slice(2, -2)}</mark> : part
  );

const ThreadsGlyph = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
  </svg>
);

const HUES = ['#B4532A', '#2F6B57', '#6A4C93', '#1F5F8B', '#9C2C4B', '#7A6A1C'];
const hueFor = (name) => HUES[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % HUES.length];

const Avatar = ({ name, size = 32 }) => (
  <span className="avatar" style={{ width: size, height: size, background: hueFor(name), fontSize: size * 0.44 }} aria-hidden="true">
    {name[0].toUpperCase()}
  </span>
);

const XPost = ({ post }) => (
  <>
    <header>
      <Avatar name={post.name} size={38} />
      <p className="x-who"><b>{post.name}</b><span>@{post.handle} · {post.time}</span></p>
      <XGlyph size={17} />
    </header>
    <p className="x-text"><Text>{post.text}</Text></p>
    <footer>
      <span><Icon name="comment" size={16} />{post.replies}</span>
      <span><Icon name="repost" size={16} />{post.reposts}</span>
      <span><Icon name="heart" size={16} />{post.likes}</span>
      <span><Icon name="views" size={16} />{post.views}</span>
      <span><Icon name="save" size={16} /></span>
    </footer>
  </>
);

const RedditPost = ({ post }) => (
  <>
    <header>
      <span className="rd-mark"><RedditGlyph size={30} /></span>
      <p className="rd-who"><b>r/{post.community}</b> · {post.time}<span>u/{post.name}</span></p>
      <Dots />
    </header>
    <p className="rd-title">{post.title}</p>
    <p className="rd-text"><Text>{post.text}</Text></p>
    <footer>
      <span><Icon name="up" size={16} />{post.likes}<Icon name="up" flip size={16} /></span>
      <span><Icon name="comment" size={16} />{post.comments}</span>
      <span><Icon name="share" size={16} />Share</span>
    </footer>
  </>
);

const ReelPost = ({ post }) => (
  <>
    <Clip name={post.media} />
    <div className="vid-top"><b>Reels</b><Icon name="camera" size={20} /></div>
    {!post.sheet && (
      <div className="vid-rail">
        <span><Icon name="heart" size={24} />{post.likes}</span>
        <span><Icon name="comment" size={24} />{post.comments}</span>
        <span><Icon name="send" size={24} />{post.shares}</span>
        <Dots vertical />
      </div>
    )}
    <div className="vid-foot">
      <p className="vid-who"><Avatar name={post.name} size={26} /><b>{post.name}</b><i>Follow</i></p>
      <p className="vid-text"><Text>{post.text}</Text></p>
      <p className="vid-audio"><Icon name="music" size={12} />{post.name} · {post.audio}</p>
    </div>
    {post.sheet && (
      <div className="sheet">
        <p className="sheet-title">Comments</p>
        {post.sheet.map((comment) => (
          <div className="sheet-row" key={comment.name}>
            <Avatar name={comment.name} size={26} />
            <p><b>{comment.name}</b> <small>{comment.time}</small><span><Text>{comment.text}</Text></span></p>
            <em><Icon name="heart" size={13} />{comment.likes}</em>
          </div>
        ))}
      </div>
    )}
  </>
);

const ShortPost = ({ post }) => (
  <>
    <Clip name={post.media} />
    <div className="vid-top"><b>Shorts</b><Icon name="search" size={20} /></div>
    <div className="vid-rail">
      <span><Icon name="thumb" size={24} fill />{post.likes}</span>
      <span><Icon name="thumb" size={24} fill flip />Dislike</span>
      <span><Icon name="comment" size={24} fill />{post.comments}</span>
      <span><Icon name="share" size={24} fill />Share</span>
    </div>
    <div className="vid-foot">
      <p className="vid-who"><Avatar name={post.name} size={26} /><b>@{post.name}</b><i className="solid">Subscribe</i></p>
      <p className="vid-text"><Text>{post.text}</Text></p>
    </div>
    <span className="short-bar" />
  </>
);

const ThreadsPost = ({ post }) => (
  <>
    <Avatar name={post.name} size={36} />
    <div>
      <p className="th-who"><b>{post.name}</b><span>{post.time}</span><ThreadsGlyph size={16} /></p>
      <p className="th-text"><Text>{post.text}</Text></p>
      <footer>
        <span><Icon name="heart" size={18} />{post.likes}</span>
        <span><Icon name="comment" size={18} />{post.replies}</span>
        <span><Icon name="repost" size={18} />{post.reposts}</span>
        <span><Icon name="send" size={17} />{post.shares}</span>
      </footer>
    </div>
  </>
);

const VIEWS = { threads: ThreadsPost, x: XPost, reddit: RedditPost, reel: ReelPost, short: ShortPost };

export const PostCard = memo(({ post }) => {
  const View = VIEWS[post.platform];
  return (
    <article className={`post post-${post.platform} ${post.dark ? 'post-dark' : ''} ${post.sheet ? 'post-tall' : ''}`}>
      <View post={post} />
    </article>
  );
});
PostCard.displayName = 'PostCard';

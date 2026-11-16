import { useEffect, useRef } from 'react';

const WIDGETS_SRC = 'https://platform.twitter.com/widgets.js';

export const TWEET_URL_RE = /^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/[^/]+\/status\/\d+/;

// Renders X's official embed. Until widgets.js loads (or if it's blocked),
// readers still see a plain link to the tweet.
export default function TweetEmbed({ url }) {
  const ref = useRef(null);

  useEffect(() => {
    const render = () => window.twttr?.widgets?.load(ref.current);

    if (window.twttr?.widgets) {
      render();
      return;
    }

    let script = document.querySelector(`script[src="${WIDGETS_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = WIDGETS_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', render);
    return () => script.removeEventListener('load', render);
  }, [url]);

  return (
    <div ref={ref} className="not-prose my-8 flex justify-center">
      <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true">
        <a href={url.replace('://x.com', '://twitter.com')} className="text-emerald-400">
          View post on X
        </a>
      </blockquote>
    </div>
  );
}

import type { HostRecord } from "@/content/hosts";
import { ASSETS } from "@/lib/assets";

function HostSocialIcons() {
  return (
    <div className="host-social-wrap">
      <a
        href="https://x.com"
        target="_blank"
        rel="noopener noreferrer"
        className="host-social-box"
        aria-label="Follow on X"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href="https://t.me"
        target="_blank"
        rel="noopener noreferrer"
        className="host-social-box"
        aria-label="Message on Telegram"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22 2L11 13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="host-social-box"
        aria-label="Follow on Instagram"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>
    </div>
  );
}

export function HostCard({ host }: { host: HostRecord }) {
  return (
    <article
      className="host-item-wrap"
      style={{ backgroundImage: `url("${ASSETS.hostCardBgRays}")` }}
    >
      <div className="host-top-info">
        <div className="host-left">
          <span className="host-text">Session Topic:</span>
          <span className="host-text">{host.sessionTopic}</span>
        </div>
        <span className="host-text">{host.displayIndex}</span>
      </div>

      <div className="host-portrait-wrap">
        <img
          src={host.portraitAsset}
          width={320}
          height={340}
          alt={host.portraitAlt}
          className="host-image"
        />
      </div>

      <div className="host-bottom-card">
        <div className="host-info-wrap">
          <div className="host-name">{host.name}</div>
          <div className="host-designation">{host.role}</div>
        </div>
        <HostSocialIcons />
      </div>
    </article>
  );
}

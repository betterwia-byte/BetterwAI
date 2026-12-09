import type { IconName } from "@/data/config";

/** Icones dessinees a la main, les memes que sur le site BetterwAI (pas de bibliotheque). */
const PATHS: Record<IconName, React.ReactNode> = {
  discord: (
    <>
      <path
        d="M8.5 6.5c-1.6.3-3 .8-4.3 1.6-1.6 3-2.1 5.9-1.9 8.8 1.5 1.1 3.2 1.8 4.9 2.2l1-1.6M15.5 6.5c1.6.3 3 .8 4.3 1.6 1.6 3 2.1 5.9 1.9 8.8-1.5 1.1-3.2 1.8-4.9 2.2l-1-1.6M7.2 16.3c3.1 1.6 6.5 1.6 9.6 0M8 7.6c2.6-.8 5.4-.8 8 0"
        fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="9.3" cy="12.6" r="1.4" fill="currentColor" />
      <circle cx="14.7" cy="12.6" r="1.4" fill="currentColor" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 3.5v11.2a3.8 3.8 0 1 1-3.8-3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 3.5c.4 2.6 2.2 4.4 4.8 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </>
  ),
  facebook: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M13.2 20.5v-7.3h2.4l.4-2.8h-2.8V8.8c0-.8.3-1.3 1.4-1.3H16V5.1a17 17 0 0 0-2.1-.1c-2 0-3.4 1.3-3.4 3.6v1.8H8.2v2.8h2.3v7.3"
        fill="currentColor"
      />
    </>
  ),
};

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="card__arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

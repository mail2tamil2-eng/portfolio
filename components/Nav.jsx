import Link from 'next/link';

export function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="4" transform="rotate(45 12 12)" fill="none" stroke="#b33f26" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.2" fill="#1e1b17" />
    </svg>
  );
}

/** onHome: use in-page links (#work) so the active state works while scrolling. */
export default function Nav({ onHome = false }) {
  const p = onHome ? '' : '/';
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Tamilarasan, home"><BrandMark />Tamilarasan</Link>
        <nav aria-label="Main">
          <a href={`${p}#work`}>Work</a>
          <a href={`${p}#how`}>How I work</a>
          <a href={`${p}#about`}>About</a>
          <a className="cta" href={`${p}#contact`}>Let’s talk</a>
        </nav>
      </div>
    </header>
  );
}

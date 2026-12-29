export function Walker({ delay = 0, children }) {
  return (
    <div className="walker" style={{ '--delay': `${delay}s` }} aria-hidden="true">
      <div className="walker__flip">
        <div className="walker__figure">{children}</div>
      </div>
    </div>
  );
}

export function DedMoroz() {
  return (
    <svg viewBox="0 0 80 120">
      <rect x="14" y="60" width="52" height="56" rx="10" fill="#B8323A" />
      <rect x="14" y="98" width="52" height="6" fill="#F5EFE0" />
      <circle cx="40" cy="36" r="17" fill="#F2D2B0" />
      <path d="M20 42 Q40 88 60 42 Q56 70 40 74 Q24 70 20 42 Z" fill="#F5EFE0" />
      <rect x="22" y="20" width="36" height="8" rx="3" fill="#F5EFE0" />
      <path d="M22 22 L40 -2 L58 22 Z" fill="#B8323A" />
      <circle cx="34" cy="34" r="2" fill="#0F2E23" />
      <circle cx="46" cy="34" r="2" fill="#0F2E23" />
      <rect x="68" y="20" width="4" height="100" fill="#5A3E2B" />
      <circle cx="70" cy="18" r="6" fill="#C9A24B" />
    </svg>
  );
}

export function SnowMaiden() {
  return (
    <svg viewBox="0 0 80 120">
      <path d="M18 116 L18 70 Q40 50 62 70 L62 116 Z" fill="#8FB8D9" />
      <rect x="18" y="78" width="44" height="4" fill="#F5EFE0" />
      <circle cx="40" cy="38" r="16" fill="#F2D2B0" />
      <path d="M24 30 Q40 4 56 30 L56 24 Q40 12 24 24 Z" fill="#F5EFE0" />
      <rect x="28" y="22" width="24" height="5" fill="#C9A24B" />
      <circle cx="34" cy="38" r="2" fill="#0F2E23" />
      <circle cx="46" cy="38" r="2" fill="#0F2E23" />
      <rect x="66" y="20" width="3" height="96" fill="#C9A24B" />
      <circle cx="67.5" cy="18" r="5" fill="#8FB8D9" />
    </svg>
  );
}
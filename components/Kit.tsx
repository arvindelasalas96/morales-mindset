// The kit, drawn as thin amber line illustrations. The site's signature motif.
// Four pieces: a stick, two balls, a yoga block, somewhere to hang.

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Stick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true">
      <g {...stroke}>
        <rect x="8" y="34" width="144" height="12" rx="6" />
        <line x1="20" y1="34" x2="20" y2="46" />
        <line x1="140" y1="34" x2="140" y2="46" />
      </g>
    </svg>
  );
}

export function Balls({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true">
      <g {...stroke}>
        <circle cx="50" cy="40" r="26" />
        <path d="M30 25 q20 15 0 30" />
        <path d="M70 25 q-20 15 0 30" />
        <circle cx="112" cy="40" r="26" />
        <path d="M92 25 q20 15 0 30" />
        <path d="M132 25 q-20 15 0 30" />
      </g>
    </svg>
  );
}

export function Block({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M20 30 L100 30 L100 68 L20 68 Z" />
        <path d="M20 30 L44 12 L124 12 L100 30" />
        <path d="M100 68 L124 50 L124 12" />
      </g>
    </svg>
  );
}

export function Hang({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true">
      <g {...stroke}>
        <line x1="12" y1="18" x2="148" y2="18" />
        <line x1="30" y1="18" x2="30" y2="6" />
        <line x1="130" y1="18" x2="130" y2="6" />
        <path d="M62 18 v20 a18 18 0 0 0 36 0 v-20" />
      </g>
    </svg>
  );
}

export const KIT_ART = [Stick, Balls, Block, Hang];

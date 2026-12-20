/* Hero diagrams for the two security pages, ported from the reference SVGs.
 * The animated dashes reuse `erp-flow` from globals.css. */

const FONT = 'var(--keyob-sans)';

/** Attacks that use AI + AI you already run → assessed, hardened, governed. */
export function SecPillarVisual() {
  const outside = [
    'PHISHING THAT READS WELL',
    'CLONED VOICE APPROVALS',
    'EXPLOITS AT MACHINE SPEED',
  ];
  const inside = ['AGENTS WITH BROAD ACCESS', 'CLIENT DATA IN PROMPTS', 'TOOLS NOBODY APPROVED'];
  return (
    <svg viewBox="0 0 460 312" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="secFlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--keyob-cyan)" />
          <stop offset="1" stopColor="var(--keyob-bronze-soft)" />
        </linearGradient>
      </defs>

      <text
        x="99"
        y="24"
        textAnchor="middle"
        fontFamily={FONT}
        fontSize="9"
        letterSpacing="0.08em"
        fill="rgba(245,248,250,.55)"
      >
        ATTACKS THAT USE AI
      </text>
      <g fontFamily={FONT} fontSize="7.4" letterSpacing="0.06em">
        {outside.map((label, i) => (
          <g key={label}>
            <rect
              x="20"
              y={36 + i * 33}
              width="158"
              height="25"
              rx="6"
              fill="rgba(245,248,250,.07)"
              stroke="rgba(245,248,250,.2)"
            />
            <text x="99" y={52 + i * 33} textAnchor="middle" fill="rgba(245,248,250,.7)">
              {label}
            </text>
          </g>
        ))}
      </g>

      <text
        x="99"
        y="156"
        textAnchor="middle"
        fontFamily={FONT}
        fontSize="9"
        letterSpacing="0.08em"
        fill="rgba(25,198,232,.85)"
      >
        AI YOU ALREADY RUN
      </text>
      <g fontFamily={FONT} fontSize="7.4" letterSpacing="0.06em">
        {inside.map((label, i) => (
          <g key={label}>
            <rect
              x="20"
              y={168 + i * 33}
              width="158"
              height="25"
              rx="6"
              fill="rgba(25,198,232,.12)"
              stroke="rgba(25,198,232,.45)"
            />
            <text x="99" y={184 + i * 33} textAnchor="middle" fill="#8fe3f3">
              {label}
            </text>
          </g>
        ))}
      </g>

      <g className="erp-flow" stroke="url(#secFlow)" strokeWidth="1.25" fill="none" opacity=".85">
        <path d="M178 48 C 212 48 226 132 246 148" />
        <path d="M178 81 C 212 81 230 136 246 148" />
        <path d="M178 114 C 212 114 232 140 246 148" />
        <path d="M178 180 C 212 180 232 160 246 148" />
        <path d="M178 213 C 212 213 230 162 246 148" />
        <path d="M178 246 C 212 246 226 166 246 148" />
      </g>
      <rect x="244" y="52" width="5" height="192" rx="2.5" fill="rgba(25,198,232,.45)" />
      <path d="M252 148 H 282" stroke="var(--keyob-bronze-soft)" strokeWidth="1.6" fill="none" />
      <path
        d="M276 143 L 283 148 L 276 153"
        stroke="var(--keyob-bronze-soft)"
        strokeWidth="1.6"
        fill="none"
      />
      <rect
        x="284"
        y="110"
        width="132"
        height="78"
        rx="13"
        fill="rgba(198,167,101,.12)"
        stroke="var(--keyob-bronze-soft)"
        strokeWidth="1.7"
      />
      <g fontFamily={FONT} fontSize="8.8" letterSpacing="0.1em" fill="#fff" textAnchor="middle">
        <text x="350" y="134">
          ASSESSED
        </text>
        <text x="350" y="152">
          HARDENED
        </text>
        <text x="350" y="170">
          GOVERNED
        </text>
      </g>
      <text
        x="230"
        y="296"
        textAnchor="middle"
        fontFamily={FONT}
        fontSize="9"
        letterSpacing="0.08em"
        fill="rgba(245,248,250,.5)"
      >
        ESSENTIAL FOR SME · ASSURANCE FOR CORPORATE
      </text>
    </svg>
  );
}

/** What each tier covers: Essential vs Assurance. */
export function SecAssessmentVisual() {
  const rows: { label: string; essential: boolean }[] = [
    { label: 'IDENTITY & ACCESS', essential: true },
    { label: 'EMAIL & IMPERSONATION', essential: true },
    { label: 'BACKUP & RESTORE', essential: true },
    { label: 'STAFF AI USE', essential: true },
    { label: 'AI AGENT PERMISSIONS', essential: true },
    { label: 'DATA FLOW MAPPING', essential: false },
    { label: 'THIRD-PARTY AI RISK', essential: false },
    { label: 'BOARD REPORTING PACK', essential: false },
  ];
  return (
    <svg viewBox="0 0 460 334" xmlns="http://www.w3.org/2000/svg">
      <text
        x="20"
        y="30"
        fontFamily={FONT}
        fontSize="9"
        letterSpacing="0.08em"
        fill="rgba(245,248,250,.55)"
      >
        WHAT EACH TIER COVERS
      </text>
      <rect
        x="356"
        y="36"
        width="72"
        height="250"
        rx="12"
        fill="rgba(198,167,101,.08)"
        stroke="rgba(198,167,101,.4)"
        strokeWidth="1.2"
      />
      <g
        fontFamily={FONT}
        fontSize="7.8"
        letterSpacing="0.08em"
        fill="rgba(245,248,250,.85)"
        textAnchor="middle"
      >
        <text x="306" y="52">
          ESSENTIAL
        </text>
        <text x="392" y="52">
          ASSURANCE
        </text>
      </g>
      <path d="M20 60 H 420" stroke="rgba(245,248,250,.18)" strokeWidth="1" />
      {rows.map((r, i) => {
        const y = 74 + i * 27;
        return (
          <g key={r.label}>
            <text
              x="20"
              y={y + 4}
              fontFamily={FONT}
              fontSize="7.4"
              letterSpacing="0.06em"
              fill="rgba(245,248,250,.68)"
            >
              {r.label}
            </text>
            <path d={`M172 ${y} H 292`} stroke="rgba(245,248,250,.1)" strokeWidth="1" />
            {r.essential ? (
              <circle cx="306" cy={y} r="4.6" fill="var(--keyob-cyan)" />
            ) : (
              <circle
                cx="306"
                cy={y}
                r="4.6"
                fill="none"
                stroke="rgba(245,248,250,.3)"
                strokeWidth="1.2"
              />
            )}
            <circle cx="392" cy={y} r="4.6" fill="var(--keyob-cyan)" />
          </g>
        );
      })}
      <text
        x="230"
        y="322"
        textAnchor="middle"
        fontFamily={FONT}
        fontSize="8.6"
        letterSpacing="0.08em"
        fill="rgba(245,248,250,.5)"
      >
        FIXED SCOPE · AGREED IN WRITING BEFORE WE START
      </text>
    </svg>
  );
}

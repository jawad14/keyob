import Link from 'next/link';
import { Section } from '@/components/ui/layout';
import { H2, H3, Text } from '@/components/ui/typography';
import { secHome } from '@/config/keyob-security';

const FONT = 'var(--keyob-sans)';

function ThreatStrip() {
  const chips = [
    ...secHome.threats.map((label) => ({ label, inside: false })),
    ...secHome.inside.map((label) => ({ label, inside: true })),
  ];
  return (
    <svg viewBox="0 0 1020 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="svlArrow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--keyob-cyan)" />
          <stop offset="1" stopColor="var(--keyob-bronze-soft)" />
        </linearGradient>
      </defs>
      <g fontFamily={FONT} fontSize="9" letterSpacing="0.08em" textAnchor="middle">
        {chips.map((c, i) => (
          <g key={c.label} className="svl-chip" style={{ animationDelay: `${i * 0.4}s` }}>
            <rect
              x={i * 130}
              y="15"
              width="120"
              height="34"
              rx="9"
              fill={c.inside ? 'rgba(25,198,232,.14)' : 'rgba(245,248,250,.07)'}
              stroke={c.inside ? 'rgba(25,198,232,.5)' : 'rgba(245,248,250,.24)'}
            />
            <text x={i * 130 + 60} y="36" fill={c.inside ? '#8fe3f3' : 'rgba(245,248,250,.8)'}>
              {c.label.toUpperCase()}
            </text>
          </g>
        ))}
      </g>
      <path d="M780 32 H 808" stroke="url(#svlArrow)" strokeWidth="1.6" fill="none" />
      <path
        d="M802 27 L 809 32 L 802 37"
        stroke="var(--keyob-bronze-soft)"
        strokeWidth="1.6"
        fill="none"
      />
      <rect
        x="818"
        y="15"
        width="192"
        height="34"
        rx="17"
        fill="rgba(198,167,101,.12)"
        stroke="rgba(198,167,101,.65)"
        strokeWidth="1.4"
      />
      <text
        x="914"
        y="36"
        textAnchor="middle"
        fontFamily={FONT}
        fontSize="9.5"
        letterSpacing="0.06em"
        fill="#dcc08a"
      >
        {secHome.outcome.toUpperCase()}
      </text>
    </svg>
  );
}

export function HomeSecuritySection() {
  return (
    <Section spacing="none" as="section" className="svl-sct" aria-labelledby="svl-home-h">
      <div className="wrap">
        <div className="svl-head">
          <span className="svl-eyebrow">{secHome.eyebrow}</span>
          <H2 id="svl-home-h">
            {secHome.heading.lead} <em>{secHome.heading.em}</em> {secHome.heading.tail}
          </H2>
          <Text className="svl-lead">{secHome.lead}</Text>
        </div>

        <div className="svl-strip" aria-hidden="true">
          <ThreatStrip />
          <div className="svl-strip-cap">{secHome.stripCaption}</div>
        </div>

        <div className="svl-split">
          {secHome.tracks.map((t) => (
            <article key={t.k} className="svl-card">
              <span className="svl-k">{t.k}</span>
              <H3>{t.title}</H3>
              <Text>{t.body}</Text>
              <ul className="svl-points">
                {t.points.map((p) => (
                  <li key={p}>
                    <span className="svl-tk" aria-hidden="true">
                      →
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="svl-rule">
          {secHome.rules.map((r) => (
            <div key={r.k}>
              <b>{r.k}</b>
              {r.body}
            </div>
          ))}
        </div>

        <div className="svl-cta">
          <Link className="erp-btn" href={secHome.primary.href}>
            {secHome.primary.label} <span aria-hidden="true">→</span>
          </Link>
          <Link className="svl-lnk" href={secHome.secondary.href}>
            {secHome.secondary.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </Section>
  );
}

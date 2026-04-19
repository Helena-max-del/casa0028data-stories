import React, { useState, useEffect } from 'react';

/* ── London landmark SVG illustrations ───────────────────────── */

const BigBenIcon = () => (
  <svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="140" width="128" height="30" fill="rgba(47,109,103,0.06)" stroke="#2f6d67" strokeWidth="1.2"/>
    <rect x="24" y="128" width="16" height="14" fill="rgba(47,109,103,0.06)" stroke="#2f6d67" strokeWidth="1"/>
    <rect x="120" y="128" width="16" height="14" fill="rgba(47,109,103,0.06)" stroke="#2f6d67" strokeWidth="1"/>
    <rect x="60" y="52" width="40" height="90" fill="rgba(47,109,103,0.05)" stroke="#2f6d67" strokeWidth="1.5"/>
    <rect x="54" y="36" width="52" height="18" fill="rgba(47,109,103,0.07)" stroke="#2f6d67" strokeWidth="1.5"/>
    <path d="M62 54 L62 42 Q66 36 70 42 L70 54Z" fill="#2f6d67" opacity="0.13" stroke="#2f6d67" strokeWidth="0.8"/>
    <path d="M76 54 L76 42 Q80 36 84 42 L84 54Z" fill="#2f6d67" opacity="0.13" stroke="#2f6d67" strokeWidth="0.8"/>
    <path d="M90 54 L90 42 Q94 36 98 42 L98 54Z" fill="#2f6d67" opacity="0.13" stroke="#2f6d67" strokeWidth="0.8"/>
    <rect x="64" y="22" width="32" height="16" fill="rgba(47,109,103,0.08)" stroke="#2f6d67" strokeWidth="1.5"/>
    <polygon points="64,22 80,4 96,22" fill="#2f6d67" opacity="0.22" stroke="#2f6d67" strokeWidth="1.5"/>
    <line x1="80" y1="4" x2="80" y2="0" stroke="#2f6d67" strokeWidth="2"/>
    <circle cx="80" cy="100" r="16" fill="white" stroke="#2f6d67" strokeWidth="1.5"/>
    <circle cx="80" cy="100" r="13" fill="none" stroke="#2f6d67" strokeWidth="0.6" opacity="0.4"/>
    <line x1="80" y1="86" x2="80" y2="89" stroke="#2f6d67" strokeWidth="2" strokeLinecap="round"/>
    <line x1="80" y1="111" x2="80" y2="114" stroke="#2f6d67" strokeWidth="2" strokeLinecap="round"/>
    <line x1="65" y1="100" x2="68" y2="100" stroke="#2f6d67" strokeWidth="2" strokeLinecap="round"/>
    <line x1="92" y1="100" x2="95" y2="100" stroke="#2f6d67" strokeWidth="2" strokeLinecap="round"/>
    <line x1="80" y1="100" x2="74" y2="89" stroke="#2f6d67" strokeWidth="2" strokeLinecap="round"/>
    <line x1="80" y1="100" x2="89" y2="93" stroke="#2f6d67" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="66" y="64" width="10" height="14" rx="5" fill="#2f6d67" opacity="0.1" stroke="#2f6d67" strokeWidth="0.8"/>
    <rect x="84" y="64" width="10" height="14" rx="5" fill="#2f6d67" opacity="0.1" stroke="#2f6d67" strokeWidth="0.8"/>
    <rect x="66" y="118" width="10" height="14" rx="5" fill="#2f6d67" opacity="0.1" stroke="#2f6d67" strokeWidth="0.8"/>
    <rect x="84" y="118" width="10" height="14" rx="5" fill="#2f6d67" opacity="0.1" stroke="#2f6d67" strokeWidth="0.8"/>
    <line x1="10" y1="172" x2="150" y2="172" stroke="#2f6d67" strokeWidth="1.2" opacity="0.22"/>
  </svg>
);

const TowerBridgeIcon = () => (
  <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 120 Q50 112 100 118 Q150 124 200 118 L200 150 L0 150Z" fill="#4a7fa0" opacity="0.08"/>
    <path d="M0 120 Q50 112 100 118 Q150 124 200 118" stroke="#4a7fa0" strokeWidth="1" opacity="0.28" fill="none"/>
    <rect x="12" y="106" width="44" height="16" fill="rgba(74,127,160,0.08)" stroke="#4a7fa0" strokeWidth="1"/>
    <rect x="144" y="106" width="44" height="16" fill="rgba(74,127,160,0.08)" stroke="#4a7fa0" strokeWidth="1"/>
    <rect x="18" y="30" width="32" height="78" fill="rgba(74,127,160,0.06)" stroke="#4a7fa0" strokeWidth="1.5"/>
    <rect x="150" y="30" width="32" height="78" fill="rgba(74,127,160,0.06)" stroke="#4a7fa0" strokeWidth="1.5"/>
    <rect x="14" y="20" width="40" height="12" fill="rgba(74,127,160,0.09)" stroke="#4a7fa0" strokeWidth="1.5"/>
    <rect x="146" y="20" width="40" height="12" fill="rgba(74,127,160,0.09)" stroke="#4a7fa0" strokeWidth="1.5"/>
    <polygon points="14,20 34,4 54,20" fill="#4a7fa0" opacity="0.22" stroke="#4a7fa0" strokeWidth="1.5"/>
    <polygon points="146,20 166,4 186,20" fill="#4a7fa0" opacity="0.22" stroke="#4a7fa0" strokeWidth="1.5"/>
    <path d="M26 72 L26 54 Q34 46 42 54 L42 72Z" fill="#4a7fa0" opacity="0.13" stroke="#4a7fa0" strokeWidth="0.8"/>
    <path d="M158 72 L158 54 Q166 46 174 54 L174 72Z" fill="#4a7fa0" opacity="0.13" stroke="#4a7fa0" strokeWidth="0.8"/>
    <rect x="50" y="46" width="100" height="8" fill="rgba(74,127,160,0.08)" stroke="#4a7fa0" strokeWidth="1.2"/>
    <rect x="50" y="88" width="100" height="8" fill="rgba(74,127,160,0.08)" stroke="#4a7fa0" strokeWidth="1.5"/>
    <path d="M34 18 Q100 52 166 18" stroke="#4a7fa0" strokeWidth="1.6" fill="none" opacity="0.65"/>
    <line x1="62" y1="50" x2="62" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
    <line x1="75" y1="46" x2="75" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
    <line x1="88" y1="44" x2="88" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
    <line x1="100" y1="44" x2="100" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
    <line x1="112" y1="44" x2="112" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
    <line x1="125" y1="46" x2="125" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
    <line x1="138" y1="50" x2="138" y2="88" stroke="#4a7fa0" strokeWidth="0.8" opacity="0.5"/>
  </svg>
);

const LondonEyeIcon = () => {
  const spokes = [0,30,60,90,120,150,180,210,240,270,300,330];
  const capsules = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="0 0 160 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="80" r="68" stroke="#3f6d4f" strokeWidth="2" fill="none"/>
      <circle cx="80" cy="80" r="60" stroke="#3f6d4f" strokeWidth="0.8" fill="rgba(63,109,79,0.03)" opacity="0.5"/>
      <circle cx="80" cy="80" r="7" fill="rgba(63,109,79,0.14)" stroke="#3f6d4f" strokeWidth="1.5"/>
      <circle cx="80" cy="80" r="3" fill="#3f6d4f" opacity="0.7"/>
      {spokes.map((deg, i) => {
        const r = (deg * Math.PI) / 180;
        return <line key={i} x1="80" y1="80" x2={80 + 60 * Math.sin(r)} y2={80 - 60 * Math.cos(r)} stroke="#3f6d4f" strokeWidth="0.8" opacity="0.45"/>;
      })}
      {capsules.map((deg, i) => {
        const r = (deg * Math.PI) / 180;
        const cx = 80 + 67 * Math.sin(r);
        const cy = 80 - 67 * Math.cos(r);
        return <ellipse key={i} cx={cx} cy={cy} rx="4.5" ry="3" fill="rgba(63,109,79,0.12)" stroke="#3f6d4f" strokeWidth="1" transform={`rotate(${deg} ${cx} ${cy})`}/>;
      })}
      <line x1="80" y1="148" x2="80" y2="172" stroke="#3f6d4f" strokeWidth="3" strokeLinecap="round"/>
      <line x1="80" y1="148" x2="44" y2="170" stroke="#3f6d4f" strokeWidth="1.8" strokeLinecap="round" opacity="0.7"/>
      <line x1="80" y1="148" x2="116" y2="170" stroke="#3f6d4f" strokeWidth="1.8" strokeLinecap="round" opacity="0.7"/>
      <line x1="28" y1="172" x2="132" y2="172" stroke="#3f6d4f" strokeWidth="2.5" strokeLinecap="round" opacity="0.6"/>
      <line x1="10" y1="182" x2="150" y2="182" stroke="#3f6d4f" strokeWidth="1.2" opacity="0.22"/>
      <path d="M0 184 Q40 180 80 184 Q120 188 160 184" stroke="#3f6d4f" strokeWidth="0.8" fill="none" opacity="0.18"/>
    </svg>
  );
};

const TheShardIcon = () => {
  const panels = [28,44,58,72,84,96,106,116,126,134,142,150,158,164,170,176];
  return (
    <svg viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="158" width="26" height="32" fill="#c85e57" opacity="0.1" stroke="#c85e57" strokeWidth="0.8"/>
      <rect x="24" y="168" width="16" height="22" fill="#c85e57" opacity="0.08" stroke="#c85e57" strokeWidth="0.8"/>
      <rect x="116" y="162" width="22" height="28" fill="#c85e57" opacity="0.1" stroke="#c85e57" strokeWidth="0.8"/>
      <rect x="122" y="150" width="16" height="40" fill="#c85e57" opacity="0.08" stroke="#c85e57" strokeWidth="0.8"/>
      <polygon points="42,190 80,10 118,190" fill="rgba(200,94,87,0.07)" stroke="#c85e57" strokeWidth="1.8"/>
      {panels.map((y, i) => {
        const progress = (y - 10) / 180;
        const hw = progress * 38;
        return <line key={i} x1={80 - hw} y1={y} x2={80 + hw} y2={y} stroke="#c85e57" strokeWidth="0.5" opacity="0.28"/>;
      })}
      <polygon points="42,190 80,10 62,190" fill="rgba(200,94,87,0.06)"/>
      <polygon points="80,10 118,190 106,190" fill="white" opacity="0.26"/>
      <line x1="80" y1="10" x2="80" y2="2" stroke="#c85e57" strokeWidth="1.8"/>
      <line x1="8" y1="192" x2="152" y2="192" stroke="#c85e57" strokeWidth="1.2" opacity="0.22"/>
    </svg>
  );
};

/* ── About method card icons ──────────────────────────────────── */

const IconData = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="16" cy="8" rx="10" ry="4" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M6 8 C6 8 6 14 6 16 C6 18.2 10.5 20 16 20 C21.5 20 26 18.2 26 16 C26 14 26 8 26 8" stroke="currentColor" strokeWidth="1.6" fill="none"/>
    <path d="M6 16 C6 18.2 10.5 20 16 20 C21.5 20 26 18.2 26 16 L26 22 C26 24.2 21.5 26 16 26 C10.5 26 6 24.2 6 22 Z" stroke="currentColor" strokeWidth="1.6" fill="none"/>
  </svg>
);

const IconMethod = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 8 L13 8 M19 8 L27 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="16" cy="8" r="3" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M5 16 L9 16 M15 16 L27 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="12" cy="16" r="3" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M5 24 L19 24 M25 24 L27 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="22" cy="24" r="3" stroke="currentColor" strokeWidth="1.6"/>
  </svg>
);

const IconRoutes = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="25" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
    <circle cx="25" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M7 21.5 C7 15 14 19 16 13 C18 7 25 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <circle cx="16" cy="16" r="2" fill="currentColor" opacity="0.5"/>
  </svg>
);

const IconShield = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 4 L26 8 L26 16 C26 21 21 26 16 28 C11 26 6 21 6 16 L6 8 Z" stroke="currentColor" strokeWidth="1.6" fill="none"/>
    <path d="M11 16 L14 19 L21 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const METHOD_CARDS = [
  {
    icon: IconData,
    title: 'Data',
    color: '#2f6d67',
    colorBg: 'rgba(47,109,103,0.1)',
    points: [
      '1,028 English Heritage blue plaques as the base dataset',
      'TfL stations distinguish hidden from inaccessible',
      'OSM tourism, green space and road context for quietness scoring',
    ],
  },
  {
    icon: IconMethod,
    title: 'Method',
    color: '#4a7fa0',
    colorBg: 'rgba(74,127,160,0.12)',
    points: [
      'Filter for low tourism visibility and walkable TfL access',
      'Quieter environmental conditions scored via OSM context',
      'Places mode for free browsing, routes mode for curated walks',
    ],
  },
  {
    icon: IconRoutes,
    title: 'Why Routes',
    color: '#3f6d4f',
    colorBg: 'rgba(63,109,79,0.11)',
    points: [
      'Routes for Quiet Seekers, Experienced Visitors and Community Advocates',
      'Real street-level path previews via OSRM foot routing',
      "12 curated walks across London's diverse neighbourhoods",
    ],
  },
  {
    icon: IconShield,
    title: 'Responsibility',
    color: '#c85e57',
    colorBg: 'rgba(200,94,87,0.1)',
    points: [
      'Surfacing hidden places can change them — especially in quiet residential areas',
      'Uncomfortable approaches and busy roads are flagged early',
      'Contributions require moderation before publication',
    ],
  },
];

/* ── Component ────────────────────────────────────────────────── */

const TEAM = [
  { name: 'Penghe Gao',   Icon: BigBenIcon,      color: '#2f6d67', landmark: 'Big Ben'       },
  { name: 'Wanqi Liu',    Icon: TowerBridgeIcon, color: '#4a7fa0', landmark: 'Tower Bridge'  },
  { name: 'Zehui Zhang',  Icon: LondonEyeIcon,   color: '#3f6d4f', landmark: 'London Eye'    },
  { name: 'Wei Chen',     Icon: TheShardIcon,    color: '#c85e57', landmark: 'The Shard'     },
];

export default function AboutSection({ counts, routeCount }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = requestAnimationFrame(() => setMounted(true)); return () => cancelAnimationFrame(t); }, []);

  return (
    <section className="about-section">
      <div className="about-shell">

        {/* ── About header ──────────────────── */}
        <div className="about-header">
          <div className="section-kicker">About us</div>
          <h2>How GemMap was built</h2>
          <p>
            A design prototype surfacing culturally significant London heritage through blue plaque data,
            TfL mobility context and OSM environmental cues.
          </p>
        </div>

        {/* ── Four method cards in a row ────── */}
        <div className={`about-grid about-grid-row${mounted ? ' about-grid-mounted' : ''}`}>
          {METHOD_CARDS.map(({ icon: Icon, title, color, colorBg, points }) => (
            <div key={title} className="about-card about-card-hero" style={{ '--card-color': color, '--card-bg': colorBg }}>
              <div className="about-card-icon">
                <Icon />
              </div>
              <strong className="about-card-title">{title}</strong>
              <ul className="about-card-list">
                {points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Team section ──────────────────── */}
        <div className="about-team-section">
          <div className="about-team-skyline" aria-hidden="true">
            <svg viewBox="0 0 1400 80" preserveAspectRatio="xMidYMax meet" fill="rgba(47,109,103,0.06)">
              <rect x="108" y="10" width="22" height="70"/><rect x="104" y="6" width="30" height="8"/>
              <rect x="111" y="0" width="16" height="8"/>
              <rect x="130" y="28" width="125" height="52"/>
              <g stroke="rgba(47,109,103,0.06)" fill="none">
                <circle cx="510" cy="28" r="44" strokeWidth="3"/>
              </g>
              <rect x="505" y="70" width="10" height="10"/>
              <rect x="800" y="20" width="24" height="60"/><rect x="910" y="20" width="24" height="60"/>
              <rect x="812" y="52" width="110" height="6"/>
              <polygon points="1010,80 1026,2 1042,80"/>
              <rect x="1160" y="22" width="34" height="58"/><rect x="1180" y="8" width="38" height="72"/>
            </svg>
          </div>

          <div className="about-team-header">
            <h2>Our Team Members</h2>
          </div>

          <div className="about-team-grid">
            {TEAM.map(({ name, Icon, color }) => (
              <div key={name} className="about-team-card" style={{ '--card-accent': color }}>
                <div className="about-landmark-wrap">
                  <Icon />
                </div>
                <strong className="about-team-name">{name}</strong>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

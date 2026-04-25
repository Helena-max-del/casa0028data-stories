import React, { useState, useEffect } from 'react';

const PERSONAS = [
  {
    id: 'Quiet Cultural Seeker',
    label: 'Quiet Cultural Seeker',
    desc: 'Calm, green spaces away from tourist crowds.',
    tag: 'Quiet hidden · env ≥ 4',
    accent: '#7bb5ad',
    filters: { hidden: 'quiet', minEnv: 4, category: 'all', context: 'all', borough: 'all', route: 'all' },
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 6 C26 6 10 4 6 20 C4 27 10 28 14 26 C18 24 20 18 26 6Z" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinejoin="round"/>
        <path d="M14 26 C14 26 13 16 20 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="10" y1="22" x2="8" y2="30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </svg>
    )
  },
  {
    id: 'Experienced London Visitor',
    label: 'Experienced London Visitor',
    desc: "Seen the big sights — now looking for deeper London.",
    tag: 'Core hidden · all themes',
    accent: '#83a6cf',
    filters: { hidden: 'core', minEnv: 2, category: 'all', context: 'all', borough: 'all', route: 'all' },
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.7"/>
        <polygon points="16,7 18.2,14 16,13 13.8,14" fill="currentColor"/>
        <polygon points="16,25 13.8,18 16,19 18.2,18" fill="currentColor" opacity="0.35"/>
        <circle cx="16" cy="16" r="2" fill="currentColor"/>
      </svg>
    )
  },
  {
    id: 'Community Heritage Advocate',
    label: 'Community Heritage Advocate',
    desc: "Surfaces under-recognised places across London's neighbourhoods.",
    tag: 'Core hidden · all plaques',
    accent: '#e7a27c',
    filters: { hidden: 'core', minEnv: 1, category: 'all', context: 'all', borough: 'all', route: 'all' },
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M5 26 C5 20 8 18 12 18 C16 18 19 20 19 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
        <circle cx="22" cy="11" r="2.8" stroke="currentColor" strokeWidth="1.4" opacity="0.65"/>
        <path d="M19 26 C19 21.5 21 20 24 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.65"/>
      </svg>
    )
  }
];

const LondonSkyline = () => (
  <svg
    className="persona-page-skyline"
    viewBox="0 0 1400 165"
    preserveAspectRatio="xMidYMax meet"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="currentColor">
      <rect x="108" y="52" width="22" height="108" />
      <rect x="104" y="46" width="30" height="10" />
      <rect x="111" y="34" width="16" height="14" />
      <rect x="116" y="22" width="8" height="14" />
    </g>
    <line x1="120" y1="8" x2="120" y2="22" stroke="currentColor" strokeWidth="2.5" />
    <g fill="currentColor">
      <rect x="130" y="72" width="125" height="88" />
      <rect x="144" y="58" width="12" height="16" />
      <rect x="176" y="64" width="10" height="11" />
      <rect x="208" y="60" width="12" height="14" />
      <rect x="238" y="54" width="15" height="20" />
    </g>
    <g fill="currentColor" opacity="0.5">
      <rect x="340" y="120" width="90" height="7" />
      <rect x="344" y="106" width="5" height="16" />
      <rect x="421" y="106" width="5" height="16" />
    </g>
    <g stroke="currentColor" fill="none">
      <circle cx="510" cy="88" r="54" strokeWidth="2.5" />
      <line x1="510" y1="34" x2="510" y2="142" strokeWidth="1" opacity="0.45" />
      <line x1="456" y1="88" x2="564" y2="88" strokeWidth="1" opacity="0.45" />
      <line x1="472" y1="50" x2="548" y2="126" strokeWidth="1" opacity="0.3" />
      <line x1="472" y1="126" x2="548" y2="50" strokeWidth="1" opacity="0.3" />
    </g>
    <g fill="currentColor">
      <rect x="505" y="140" width="10" height="10" />
      <rect x="498" y="148" width="24" height="5" />
    </g>
    <g fill="currentColor" opacity="0.55">
      <rect x="610" y="100" width="18" height="60" />
      <rect x="636" y="88" width="22" height="72" />
      <rect x="666" y="108" width="16" height="52" />
    </g>
    <g fill="currentColor">
      <rect x="800" y="60" width="24" height="100" />
      <rect x="796" y="55" width="32" height="9" />
      <rect x="910" y="60" width="24" height="100" />
      <rect x="906" y="55" width="32" height="9" />
    </g>
    <path d="M812 74 C835 44, 879 44, 922 74" stroke="currentColor" strokeWidth="3" fill="none" />
    <rect x="812" y="112" width="110" height="9" fill="currentColor" opacity="0.75" />
    <g stroke="currentColor" strokeWidth="1.5" opacity="0.5">
      <line x1="812" y1="75" x2="812" y2="112" />
      <line x1="833" y1="61" x2="831" y2="112" />
      <line x1="849" y1="55" x2="848" y2="112" />
      <line x1="868" y1="55" x2="868" y2="112" />
      <line x1="885" y1="61" x2="884" y2="112" />
      <line x1="905" y1="75" x2="905" y2="112" />
    </g>
    <polygon points="1010,160 1026,14 1042,160" fill="currentColor" />
    <polygon points="1026,14 1042,56 1054,18" fill="currentColor" opacity="0.38" />
    <ellipse cx="1100" cy="100" rx="14" ry="52" fill="currentColor" opacity="0.7" />
    <rect x="1086" y="148" width="28" height="12" fill="currentColor" />
    <g fill="currentColor">
      <rect x="1160" y="70" width="34" height="90" />
      <polygon points="1160,70 1177,52 1194,70" />
      <rect x="1204" y="90" width="28" height="70" />
      <polygon points="1204,90 1218,76 1232,90" />
      <rect x="1242" y="82" width="30" height="78" />
      <rect x="1282" y="98" width="24" height="62" />
      <rect x="1316" y="86" width="28" height="74" />
      <rect x="1354" y="105" width="20" height="55" />
    </g>
    <line x1="0" y1="160" x2="1400" y2="160" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
  </svg>
);

export default function PersonaPage({ onOpenRoutes, onOpenPlaces }) {
  const [selected, setSelected] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  const handleSelect = (persona) => {
    if (redirecting) return;
    setSelected(persona.id);
    setRedirecting(true);
    setTimeout(() => {
      onOpenRoutes(persona.id);
    }, 420);
  };

  const handleSkip = () => {
    onOpenPlaces();
  };

  return (
    <section className={`persona-page${mounted ? ' persona-page-mounted' : ''}`}>
      <LondonSkyline />

      <div className="persona-page-content">
        <div className="persona-page-header">
          <span className="persona-entry-eyebrow">Choose your experience</span>
          <h1 className="persona-page-title">Who are you exploring as?</h1>
          <p className="persona-page-sub">
            Pick a persona — we'll find the right routes and hidden gems for you.
          </p>
        </div>

        <div className={`persona-entry-cards persona-page-cards${mounted ? ' persona-page-cards-visible' : ''}`}>
          {PERSONAS.map((persona, i) => {
            const isSelected = selected === persona.id;
            return (
              <button
                key={persona.id}
                type="button"
                className={`persona-entry-card${isSelected ? ' persona-entry-card-selected' : ''}${redirecting && !isSelected ? ' persona-page-card-dimmed' : ''}`}
                style={{ '--pe-accent': persona.accent, animationDelay: `${i * 90}ms` }}
                onClick={() => handleSelect(persona)}
                disabled={redirecting}
              >
                <div className="persona-entry-card-icon">{persona.icon}</div>
                <div className="persona-entry-card-body">
                  <strong>{persona.label}</strong>
                  <p>{persona.desc}</p>
                  <span className="persona-entry-card-tag">{persona.tag}</span>
                </div>
                {isSelected && (
                  <div className="persona-entry-card-check">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7.5" fill="currentColor" opacity="0.15"/>
                      <polyline points="4,8 7,11 12,5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="persona-page-footer">
          {redirecting ? (
            <p className="persona-page-redirect-hint">
              <span className="persona-page-redirect-dot" />
              Building your personalised route…
            </p>
          ) : (
            <button type="button" className="persona-entry-skip persona-page-skip" onClick={handleSkip}>
              Skip — explore freely
              <span className="persona-page-skip-arrow">→</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import IntroMap from './IntroMap.jsx';
import { ROUTE_PERSONAS } from '../constants.js';

const IconCompass = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.6"/>
    <polygon points="16,6 18.8,14.2 16,13 13.2,14.2" fill="currentColor"/>
    <polygon points="16,26 13.2,17.8 16,19 18.8,17.8" fill="currentColor" opacity="0.38"/>
    <circle cx="16" cy="16" r="2.2" fill="currentColor"/>
    <line x1="5" y1="16" x2="13" y2="16" stroke="currentColor" strokeWidth="1.4" opacity="0.35"/>
    <line x1="19" y1="16" x2="27" y2="16" stroke="currentColor" strokeWidth="1.4" opacity="0.35"/>
  </svg>
);

const IconRoute = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="25" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
    <circle cx="25" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M7 21.5 C7 15 14 19 16 13 C18 7 25 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <circle cx="16" cy="16" r="2" fill="currentColor" opacity="0.55"/>
  </svg>
);

const IconStory = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 6 Q6 4 8 4 L24 4 Q26 4 26 6 L26 22 Q26 24 24 24 L18 24 L14 28 L14 24 L8 24 Q6 24 6 22 Z" stroke="currentColor" strokeWidth="1.6" fill="none"/>
    <line x1="10" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="10" y1="14" x2="22" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="10" y1="18" x2="17" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const IconInfo = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.6"/>
    <circle cx="16" cy="10.5" r="1.8" fill="currentColor"/>
    <line x1="16" y1="14.5" x2="16" y2="23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="12.5" y1="23" x2="19.5" y2="23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
  </svg>
);

const LondonSkyline = () => (
  <svg
    className="hero-skyline"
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
      <line x1="487" y1="40" x2="533" y2="136" strokeWidth="1" opacity="0.2" />
      <line x1="487" y1="136" x2="533" y2="40" strokeWidth="1" opacity="0.2" />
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

export default function HeroLanding({
  boundary,
  heroFeatures,
  counts,
  routeDefs,
  routeAudience,
  routePersonaCounts,
  onChoosePersona,
  onExploreMap,
  onOpenPlaces,
  onOpenRoutes,
  onOpenStories,
  onOpenAbout
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section className={`hero-section${mounted ? ' hero-mounted' : ''}`}>
      <IntroMap boundary={boundary} features={heroFeatures} />
      <div className="hero-scrim" />
      <LondonSkyline />

      <div className="hero-content hero-content-centered">
        {/* Centered headline block */}
        <div className="hero-copy hero-copy-centered">
          <h1 className="hero-title-gradient">GemMap: London's Hidden Heritage</h1>
          <p className="hero-lead">
            Official blue plaques re-read through TfL access, tourism density and green surroundings —
            revealing cultural sites that matter but are often missing from mainstream visitor flows.
          </p>
        </div>

        {/* Stats row */}
        <div className="hero-stats hero-stats-centered">
          <div className="hero-stat">
            <strong>{counts.official}</strong>
            <span>plaques</span>
          </div>
          <div className="hero-stat">
            <strong>{counts.core}</strong>
            <span>core hidden</span>
          </div>
          <div className="hero-stat">
            <strong>{counts.quiet}</strong>
            <span>quiet hidden</span>
          </div>
          <div className="hero-stat">
            <strong>{Object.keys(routeDefs).length + 1}</strong>
            <span>routes</span>
          </div>
        </div>

        {/* 4 cards in a row */}
        <div className="hero-menu hero-menu-row">
          <button type="button" className="hero-menu-card" onClick={onOpenPlaces}>
            <div className="hero-card-icon hero-card-icon-explore">
              <IconCompass />
            </div>
            <strong>Explore Hidden Gems</strong>
            <p>Filter by theme, borough and quietness to discover overlooked plaques.</p>
            <span className="hero-menu-meta">Places-first mode &rarr;</span>
          </button>

          <button type="button" className="hero-menu-card hero-menu-card-route" onClick={() => onOpenRoutes()}>
            <div className="hero-card-icon hero-card-icon-route">
              <IconRoute />
            </div>
            <strong>Plan Your Route</strong>
            <p>Follow persona-led walks with real street-level path previews across London.</p>
            <span className="hero-menu-meta">{Object.keys(routeDefs).length} curated + 1 custom &rarr;</span>
          </button>

          <button type="button" className="hero-menu-card" onClick={onOpenStories}>
            <div className="hero-card-icon hero-card-icon-story">
              <IconStory />
            </div>
            <strong>Uncover Stories</strong>
            <p>Suggest a missing heritage site and place it on the map.</p>
            <span className="hero-menu-meta">Local draft prototype &rarr;</span>
          </button>

          <button type="button" className="hero-menu-card" onClick={onOpenAbout}>
            <div className="hero-card-icon hero-card-icon-about">
              <IconInfo />
            </div>
            <strong>About</strong>
            <p>Data sources, method and the social implications of surfacing hidden places.</p>
            <span className="hero-menu-meta">Data + method &rarr;</span>
          </button>
        </div>

        {/* CTA */}
        <div className="hero-cta-row">
          <button type="button" className="hero-button hero-button-primary" onClick={onExploreMap}>
            Enter the map &darr;
          </button>
        </div>
      </div>

    </section>
  );
}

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

const GREEN = '#2D5547';

export default function PersonaEntry({ onApply, onOpenRoutes, visible }) {
  const [selected, setSelected] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [skipHover, setSkipHover] = useState(false);

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setMounted(true), 30);
      return () => clearTimeout(t);
    } else {
      setMounted(false);
      setSelected(null);
    }
  }, [visible]);

  if (!visible) return null;

  const handleSelect = persona => {
    setSelected(persona.id);
    onApply({ ...persona.filters, search: '' });
    onOpenRoutes(persona.id);
  };

  const handleSkip = () => {
    onApply(null);
  };

  return (
    <div className={`persona-entry${mounted ? ' persona-entry-visible' : ''}`}>
      <div className="persona-entry-inner">
        <div className="persona-entry-header">
          <span className="persona-entry-eyebrow">Start exploring</span>
          <h2 className="persona-entry-title">Who are you exploring as?</h2>
          <p className="persona-entry-sub">Pick a starting point — we'll set the right filters for you.</p>
        </div>

        <div className="persona-entry-cards">
          {PERSONAS.map((persona, i) => {
            const isSelected = selected === persona.id;
            return (
              <button
                key={persona.id}
                type="button"
                className={`persona-entry-card${isSelected ? ' persona-entry-card-selected' : ''}`}
                style={{
                  '--pe-accent': persona.accent,
                  animationDelay: `${i * 80}ms`
                }}
                onClick={() => handleSelect(persona)}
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

        <div className="persona-entry-footer" style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
          <button
            type="button"
            className="persona-entry-skip"
            onClick={handleSkip}
            onMouseEnter={() => setSkipHover(true)}
            onMouseLeave={() => setSkipHover(false)}
            style={{
              padding: '12px 30px',
              background: skipHover ? GREEN : 'transparent',
              color: skipHover ? '#FFFFFF' : GREEN,
              border: `1.5px solid ${GREEN}`,
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'background 0.25s, color 0.25s, transform 0.25s, box-shadow 0.25s',
              transform: skipHover ? 'translateY(-2px)' : 'translateY(0)',
              boxShadow: skipHover
                ? '0 8px 22px rgba(45, 85, 71, 0.25)'
                : '0 2px 6px rgba(45, 85, 71, 0.08)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            Skip — explore freely
            <span
              style={{
                display: 'inline-block',
                transform: skipHover ? 'translateX(4px)' : 'translateX(0)',
                transition: 'transform 0.25s',
              }}
            >
              →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

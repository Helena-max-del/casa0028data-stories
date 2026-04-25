import React from 'react';
import RankingPanel from './RankingPanel.jsx';
import {
  CAT_COLORS,
  CAT_LABELS,
  CONTEXT_COLORS,
  CONTEXT_LABELS,
  HIDDEN_DESCRIPTIONS,
  HIDDEN_LABELS,
  ROUTE_PERSONAS
} from '../constants.js';

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5"/>
    <line x1="10.5" y1="10.5" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export default function Sidebar({
  counts,
  filters,
  setFilters,
  boroughOptions,
  boroughRanking,
  categoryRanking,
  sidebarOpen,
  onClose,
  onOpenPlaces,
  onOpenRoutes
}) {
  const activeFilterCount = [
    filters.hidden !== 'core',
    filters.category !== 'all',
    filters.context !== 'all',
    filters.borough !== 'all',
    filters.minEnv > 1,
    filters.search.trim().length > 0
  ].filter(Boolean).length;
  const setHidden = value => setFilters(current => ({ ...current, hidden: value, route: 'all' }));
  const setType = value =>
    setFilters(current => {
      if (value === 'all') {
        return { ...current, category: 'all' };
      }

      const currentValues =
        current.category === 'all'
          ? []
          : Array.isArray(current.category)
            ? current.category
            : [current.category];
      const nextValues = currentValues.includes(value)
        ? currentValues.filter(item => item !== value)
        : [...currentValues, value];

      return {
        ...current,
        category: nextValues.length ? nextValues : 'all'
      };
    });
  const setContext = value => setFilters(current => ({ ...current, context: value }));
  const setBorough = value => setFilters(current => ({ ...current, borough: value }));
  const setMinEnv = value => setFilters(current => ({ ...current, minEnv: value }));
  const setSearch = value => setFilters(current => ({ ...current, search: value }));

  const isThemeActive = value => {
    if (value === 'all') return filters.category === 'all';
    if (filters.category === 'all') return false;
    return Array.isArray(filters.category)
      ? filters.category.includes(value)
      : filters.category === value;
  };

  const Chip = ({ value, label, current, onClick, swatch }) => (
    <span
      className={'chip' + (current === value ? ' active' : '')}
      onClick={() => onClick(value)}
    >
      {label}
      {swatch ? <span className="chip-swatch" style={{ background: swatch }} /> : null}
    </span>
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-header-title-row">
          <div className="sidebar-gem-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 9l9 13 9-13-9-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none"/>
              <path d="M3 9h18M8 9L12 2M16 9l-4-7M3 9l9 13M21 9l-9 13" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.5"/>
            </svg>
          </div>
          <h1>Map explorer</h1>
          {activeFilterCount > 0 && (
            <span className="sidebar-filter-badge">{activeFilterCount} active</span>
          )}
        </div>
        <div className="sidebar-header-bottom-row">
          <p className="subtitle">Browse places directly or switch into a route-first guide.</p>
          {sidebarOpen ? (
            <button type="button" className="sidebar-close" onClick={onClose}>Hide</button>
          ) : null}
        </div>
      </div>

      <div className="stats-grid panel">
        <div className="stat-card">
          <span className="stat-label">Official EH plaques</span>
          <strong>{counts.official}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Core hidden</span>
          <strong>{counts.core}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Quiet hidden</span>
          <strong>{counts.quiet}</strong>
        </div>
      </div>

      <div className="panel route-launch-panel">
        <div className="route-launch-copy">
          <h2>Explore mode</h2>
          <div className="route-mode-row">
            <button type="button" className="route-mode-pill route-mode-pill-secondary" onClick={onOpenPlaces}>
              Places
            </button>
            <button type="button" className="route-mode-pill" onClick={() => onOpenRoutes()}>
              Route guide
            </button>
          </div>
        </div>
        <div className="route-persona-shortcuts">
          {ROUTE_PERSONAS.map(persona => (
            <button
              key={persona.id}
              type="button"
              className="route-persona-shortcut"
              style={{ '--persona-accent': persona.accent }}
              onClick={() => onOpenRoutes(persona.id)}
            >
              {persona.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="panel">
        <h2><span className="panel-h2-icon">◎</span>Hidden definition</h2>
        <div className="chip-row">
          {Object.entries(HIDDEN_LABELS).map(([key, label]) => (
            <Chip key={key} value={key} label={label} current={filters.hidden} onClick={setHidden} />
          ))}
        </div>
        <div className="panel-caption">{HIDDEN_DESCRIPTIONS[filters.hidden]}</div>
      </div>

      <div className="panel">
        <h2><span className="panel-h2-icon">⌕</span>Search</h2>
        <div className="search-wrap">
          <span className="search-icon"><SearchIcon /></span>
          <input
            className="search-input"
            type="search"
            placeholder="Person, profession, borough..."
            value={filters.search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>
      </div>

      <div className="panel">
        <h2><span className="panel-h2-icon">◈</span>Theme</h2>
        <div className="chip-row">
          <span className={'chip' + (isThemeActive('all') ? ' active' : '')} onClick={() => setType('all')}>
            All themes
          </span>
          {Object.entries(CAT_LABELS).map(([key, label]) => {
            const active = isThemeActive(key);
            return (
              <span
                key={key}
                className={'chip' + (active ? ' active chip-cat-active' : '')}
                style={active ? { '--chip-active-bg': CAT_COLORS[key], '--chip-active-border': CAT_COLORS[key] } : {}}
                onClick={() => setType(key)}
              >
                {label}
                <span className="chip-swatch" style={{ background: CAT_COLORS[key] }} />
              </span>
            );
          })}
        </div>
      </div>

      <div className="panel">
        <h2><span className="panel-h2-icon">⬡</span>Context</h2>
        <div className="chip-row">
          <Chip value="all" label="All contexts" current={filters.context} onClick={setContext} />
          {Object.entries(CONTEXT_LABELS).map(([key, label]) => (
            <Chip
              key={key}
              value={key}
              label={label}
              current={filters.context}
              onClick={setContext}
              swatch={CONTEXT_COLORS[key]}
            />
          ))}
        </div>
      </div>

      <div className="panel">
        <h2><span className="panel-h2-icon">⊙</span>Borough</h2>
        <select
          className="select-input"
          value={filters.borough}
          onChange={event => setBorough(event.target.value)}
        >
          <option value="all">All boroughs</option>
          {boroughOptions.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="panel">
        <h2><span className="panel-h2-icon">🍃</span>Quietness</h2>
        <div className="slider-row">
          <span>1</span>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={filters.minEnv}
            onChange={event => setMinEnv(parseInt(event.target.value, 10))}
          />
          <span>5</span>
          <span className="slider-value">{filters.minEnv}</span>
        </div>
      </div>

      <RankingPanel
        boroughRanking={boroughRanking}
        categoryRanking={categoryRanking}
        currentBorough={filters.borough}
        currentCategory={filters.category}
        onSelectBorough={setBorough}
        onSelectCategory={setType}
      />
    </aside>
  );
}

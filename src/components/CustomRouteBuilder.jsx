import React, { useState, useMemo } from 'react';
import { CAT_COLORS, CAT_LABELS } from '../constants.js';

const MAX_STOPS = 6;

export default function CustomRouteBuilder({
  allFeatures,
  customStops,
  setCustomStops,
  activeRoute,
  onActivate,
  onClear
}) {
  const [query, setQuery] = useState('');

  const stopFeatures = useMemo(() => {
    return customStops
      .map(id => allFeatures.find(f => f.properties.id === id))
      .filter(Boolean);
  }, [customStops, allFeatures]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allFeatures
      .filter(f => {
        const p = f.properties;
        return (
          !customStops.includes(p.id) &&
          [p.name, p.borough, p.professions_text, CAT_LABELS[p.category]]
            .filter(Boolean)
            .some(v => v.toLowerCase().includes(q))
        );
      })
      .slice(0, 8);
  }, [query, allFeatures, customStops]);

  const addStop = id => {
    if (customStops.length >= MAX_STOPS) return;
    setCustomStops(prev => [...prev, id]);
    setQuery('');
  };

  const removeStop = id => {
    setCustomStops(prev => prev.filter(s => s !== id));
  };

  const isActive = activeRoute === '__custom__';

  return (
    <div className="custom-route-builder">
      <div className="custom-route-header">
        <div className="route-detail-kicker">Build your own route</div>
        <p className="custom-route-desc">
          Search and add up to {MAX_STOPS} plaques — we'll generate a walking route between them.
        </p>
      </div>

      {/* Search */}
      <div className="custom-route-search-wrap">
        <input
          className="custom-route-search"
          type="search"
          placeholder="Search by name, borough, theme..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          disabled={customStops.length >= MAX_STOPS}
        />
        {searchResults.length > 0 && (
          <div className="custom-route-results">
            {searchResults.map(f => {
              const p = f.properties;
              return (
                <button
                  key={p.id}
                  type="button"
                  className="custom-route-result"
                  onClick={() => addStop(p.id)}
                >
                  <span
                    className="custom-route-result-dot"
                    style={{ background: CAT_COLORS[p.category] || '#7bb5ad' }}
                  />
                  <span className="custom-route-result-name">{p.name}</span>
                  <span className="custom-route-result-meta">{p.borough}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Stop list */}
      {stopFeatures.length > 0 ? (
        <div className="custom-stop-list">
          {stopFeatures.map((f, i) => {
            const p = f.properties;
            return (
              <div key={p.id} className="custom-stop-item">
                <span className="custom-stop-index">{i + 1}</span>
                <div className="custom-stop-body">
                  <strong>{p.name}</strong>
                  <span>{p.borough}{p.nearest_station ? ` · ${p.nearest_station}` : ''}</span>
                </div>
                <button
                  type="button"
                  className="custom-stop-remove"
                  onClick={() => removeStop(p.id)}
                  aria-label="Remove"
                >
                  ×
                </button>
              </div>
            );
          })}
          <div className="custom-stop-count">
            {customStops.length} / {MAX_STOPS} stops
          </div>
        </div>
      ) : (
        <div className="custom-route-empty">
          Add at least 2 stops to generate a route.
        </div>
      )}

      {/* Actions */}
      <div className="custom-route-actions">
        <button
          type="button"
          className={'custom-route-activate' + (isActive ? ' active' : '')}
          disabled={customStops.length < 2}
          onClick={onActivate}
        >
          {isActive ? '✓ Route active on map' : 'Preview on map →'}
        </button>
        {customStops.length > 0 && (
          <button type="button" className="custom-route-clear" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}

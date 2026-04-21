import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import HeritageMap from './components/HeritageMap.jsx';
import ExplorerPanels from './components/ExplorerPanels.jsx';
import ContextSummary from './components/ContextSummary.jsx';
import HeroLanding from './components/HeroLanding.jsx';
import CategoryMixPanel from './components/CategoryMixPanel.jsx';
import StoryContributionSection from './components/StoryContributionSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import PersonaEntry from './components/PersonaEntry.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import NavSidebar from './components/NavSidebar.jsx';
import { CAT_LABELS, ROUTE_PERSONAS } from './constants.js';

const DATASET_PATH = 'data/processed/hidden-heritage-sites.geojson';
const SITE_CONTEXT_PATH = 'data/processed/site-context.json';
const LONDON_BOUNDARY_PATH = 'data/boundaries/greater-london-boundary.json';
const LONDON_BOROUGHS_PATH = 'data/boundaries/london-boroughs.geojson';

function matchesHiddenFilter(feature, hidden) {
  const props = feature.properties;
  if (hidden === 'quiet') return props.hidden_quiet;
  if (hidden === 'all') return true;
  return props.hidden_core;
}
function matchesSearch(props, rawSearch) {
  const searchText = rawSearch.trim().toLowerCase();
  if (!searchText) return true;
  return [props.name, props.professions_text, props.borough, props.official_category_text]
    .filter(Boolean).some(v => v.toLowerCase().includes(searchText));
}
function matchesFilters(feature, filters, ignoredKeys = []) {
  const ignore = new Set(ignoredKeys);
  const props = feature.properties;
  const categoryFilter = filters.category === 'all' ? []
    : Array.isArray(filters.category) ? filters.category : [filters.category];
  if (!ignore.has('hidden') && !matchesHiddenFilter(feature, filters.hidden)) return false;
  if (!ignore.has('category') && categoryFilter.length && !categoryFilter.includes(props.category)) return false;
  if (!ignore.has('context') && filters.context !== 'all' && props.place_context !== filters.context) return false;
  if (!ignore.has('borough') && filters.borough !== 'all' && props.borough !== filters.borough) return false;
  if (!ignore.has('route') && filters.route !== 'all' && !(props.routes || []).includes(filters.route)) return false;
  if (!ignore.has('minEnv') && props.environment_score < filters.minEnv) return false;
  if (!ignore.has('search') && !matchesSearch(props, filters.search)) return false;
  return true;
}
function aggregateCounts(features, keyGetter) {
  const counts = new Map();
  for (const feature of features) {
    const key = keyGetter(feature);
    if (!key) continue;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()].map(([key, count]) => ({ key, count }))
    .sort((a, b) => (b.count - a.count) || a.key.localeCompare(b.key));
}
function aggregateRouteStations(features) {
  const byStation = new Map();
  for (const feature of features) {
    const props = feature.properties;
    if (!props.nearest_station || props.nearest_station_lat == null || props.nearest_station_lon == null) continue;
    const current = byStation.get(props.nearest_station) || {
      name: props.nearest_station, lat: props.nearest_station_lat,
      lon: props.nearest_station_lon, count: 0, lines: new Set()
    };
    current.count += 1;
    for (const line of props.station_lines || []) current.lines.add(line);
    byStation.set(props.nearest_station, current);
  }
  return [...byStation.values()].map(item => ({
    name: item.name, lat: item.lat, lon: item.lon, count: item.count, lines: [...item.lines]
  })).sort((a, b) => (b.count - a.count) || a.name.localeCompare(b.name)).slice(0, 6);
}
function orderedFeatures(features) {
  if (features.length <= 2) return features;
  const pool = [...features];
  const ordered = [pool.shift()];
  while (pool.length) {
    const last = ordered.at(-1);
    const [lastLon, lastLat] = last.geometry.coordinates;
    let nearestIndex = 0, nearestDistance = Infinity;
    pool.forEach((c, i) => {
      const [lon, lat] = c.geometry.coordinates;
      const d = (lat - lastLat) ** 2 + (lon - lastLon) ** 2;
      if (d < nearestDistance) { nearestDistance = d; nearestIndex = i; }
    });
    ordered.push(pool.splice(nearestIndex, 1)[0]);
  }
  return ordered;
}
function segmentCost(features) {
  if (features.length <= 1) return 0;
  let cost = 0, minLat = Infinity, maxLat = -Infinity, minLon = Infinity, maxLon = -Infinity;
  for (let i = 0; i < features.length; i++) {
    const [lon, lat] = features[i].geometry.coordinates;
    minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
    minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
    if (i > 0) {
      const [pLon, pLat] = features[i - 1].geometry.coordinates;
      cost += ((lat - pLat) ** 2 + (lon - pLon) ** 2) * 100000;
    }
  }
  const spread = (maxLat - minLat) ** 2 + (maxLon - minLon) ** 2;
  return cost + spread * 100000;
}
function pickRouteStops(features, limit) {
  if (features.length <= limit) return orderedFeatures(features);
  const ordered = orderedFeatures(features);
  let best = ordered.slice(0, limit), bestCost = segmentCost(best);
  for (let s = 1; s <= ordered.length - limit; s++) {
    const w = ordered.slice(s, s + limit), c = segmentCost(w);
    if (c < bestCost) { bestCost = c; best = w; }
  }
  return best;
}
function buildRouteLegs(features) {
  if (!features || features.length < 2) return [];
  return features.slice(0, -1).map((from, i) => ({ from, to: features[i + 1] }));
}
function isValidRouteCoordinate(v) {
  return Array.isArray(v) && v.length >= 2 && Number.isFinite(v[0]) && Number.isFinite(v[1])
    && Math.abs(v[1]) <= 90 && Math.abs(v[0]) <= 180;
}
function stepStreetName(step) { return step?.name || step?.ref || 'the next street'; }
function formatRouteInstruction(step) {
  const m = step?.maneuver || {}; const type = m.type || 'continue';
  const modifier = m.modifier; const street = stepStreetName(step);
  if (type === 'depart') return `Start on ${street}`;
  if (type === 'arrive') return 'Arrive at the next stop';
  if (type === 'roundabout') return street === 'the next street' ? 'Take the roundabout' : `Take the roundabout onto ${street}`;
  if (type === 'merge') return street === 'the next street' ? 'Merge ahead' : `Merge onto ${street}`;
  if (type === 'end of road') return street === 'the next street' ? 'At the end of the road continue ahead' : `At the end of the road continue onto ${street}`;
  if (modifier) {
    const action = modifier === 'straight' ? 'Continue' : modifier.charAt(0).toUpperCase() + modifier.slice(1);
    return street === 'the next street' ? action : `${action} onto ${street}`;
  }
  return street === 'the next street'
    ? type.charAt(0).toUpperCase() + type.slice(1)
    : `${type.charAt(0).toUpperCase() + type.slice(1)} on ${street}`;
}
function emptyContextLayers() { return { tourism: false, green: false, water: false, roads: false }; }
function normalizeBoroughName(name = '') {
  return name.replace(/^London Borough of /i, '').replace(/^Royal Borough of /i, '')
    .replace(/^City of /i, '').replace(/^City and County of the City of /i, '')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}

export default function App() {
  const navigate = useNavigate();

  const [entered, setEntered] = useState(false);
  const [dataset, setDataset] = useState({ type: 'FeatureCollection', metadata: {}, features: [] });
  const [siteContext, setSiteContext] = useState({ features: {} });
  const [boundary, setBoundary] = useState(null);
  const [boroughBoundaries, setBoroughBoundaries] = useState(null);
  const [filters, setFilters] = useState({
    hidden: 'core', category: 'all', context: 'all', borough: 'all',
    route: 'all', minEnv: 1, search: ''
  });
  const [activePanel, setActivePanel] = useState(null);
  const [selectedFeatureId, setSelectedFeatureId] = useState(null);
  const [contextLayers, setContextLayers] = useState(emptyContextLayers);
  const [routeStopLimit, setRouteStopLimit] = useState(4);
  const [routeLegIndex, setRouteLegIndex] = useState(0);
  const [routeAudience, setRouteAudience] = useState(ROUTE_PERSONAS[0].id);
  const [experienceMode, setExperienceMode] = useState('places');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [routePanelCollapsed, setRoutePanelCollapsed] = useState(false);
  const [personaEntryVisible, setPersonaEntryVisible] = useState(true);
  const [customStops, setCustomStops] = useState([]);
  const [routeDirections, setRouteDirections] = useState({ status: 'idle', data: null, error: null });
  const mapApiRef = useRef(null);
  const mapShellRef = useRef(null);

  const handleFeatureSelect = useCallback(id => setSelectedFeatureId(id), []);
  const handleClearSelection = useCallback(() => setSelectedFeatureId(null), []);
  const handleMapReady = useCallback(api => { mapApiRef.current = api; }, []);

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + DATASET_PATH).then(r => r.json()).then(setDataset)
      .catch(e => console.error(`Failed to load ${DATASET_PATH}`, e));
  }, []);
  useEffect(() => {
    fetch(import.meta.env.BASE_URL + LONDON_BOUNDARY_PATH).then(r => r.json()).then(data => {
      const item = Array.isArray(data) ? data[0] : data;
      if (!item?.geojson) return;
      setBoundary({
        type: 'Feature',
        properties: { name: item.display_name || item.name || 'Greater London boundary' },
        geometry: item.geojson
      });
    }).catch(e => console.error(`Failed to load ${LONDON_BOUNDARY_PATH}`, e));
  }, []);
  useEffect(() => {
    fetch(import.meta.env.BASE_URL + SITE_CONTEXT_PATH).then(r => r.json()).then(setSiteContext)
      .catch(e => console.error(`Failed to load ${SITE_CONTEXT_PATH}`, e));
  }, []);
  useEffect(() => {
    fetch(import.meta.env.BASE_URL + LONDON_BOROUGHS_PATH).then(r => r.json()).then(setBoroughBoundaries)
      .catch(e => console.error(`Failed to load ${LONDON_BOROUGHS_PATH}`, e));
  }, []);

  const counts = useMemo(() => {
    const f = dataset.features || [];
    return {
      official: f.length,
      core: f.filter(x => x.properties.hidden_core).length,
      quiet: f.filter(x => x.properties.hidden_quiet).length
    };
  }, [dataset]);

  const boroughOptions = useMemo(() => {
    return [...new Set(dataset.features.map(f => f.properties.borough).filter(Boolean))].sort();
  }, [dataset]);

  const scopedFeatures = useMemo(() => {
    return dataset.features.filter(f => matchesFilters(f, filters, ['route']));
  }, [dataset, filters]);

  const routeCounts = useMemo(() => {
    const c = {};
    for (const f of scopedFeatures)
      for (const r of f.properties.routes || []) c[r] = (c[r] || 0) + 1;
    return c;
  }, [scopedFeatures]);

  const routePersonaCounts = useMemo(() => {
    const c = Object.fromEntries(ROUTE_PERSONAS.map(p => [p.id, 0]));
    for (const r of Object.values(dataset.metadata.routes || {}))
      for (const p of r.recommended_for || []) c[p] = (c[p] || 0) + 1;
    return c;
  }, [dataset.metadata.routes]);

  const visible = useMemo(() => {
    if (filters.route === '__custom__') {
      return customStops.map(id => dataset.features.find(f => f.properties.id === id)).filter(Boolean);
    }
    const filtered = dataset.features.filter(f => matchesFilters(f, filters));
    if (filters.route === 'all') return filtered;
    return pickRouteStops(filtered, routeStopLimit);
  }, [dataset, filters, routeStopLimit, customStops]);

  const boroughRanking = useMemo(() => aggregateCounts(
    dataset.features.filter(f => matchesFilters(f, filters, ['borough'])),
    f => f.properties.borough
  ), [dataset, filters]);

  const categoryRanking = useMemo(() => aggregateCounts(
    dataset.features.filter(f => matchesFilters(f, filters, ['category'])),
    f => f.properties.category
  ), [dataset, filters]);

  const categoryComposition = useMemo(() => {
    const c = new Map();
    for (const f of visible) c.set(f.properties.category, (c.get(f.properties.category) || 0) + 1);
    return Object.keys(CAT_LABELS).map(k => ({ key: k, count: c.get(k) || 0 }));
  }, [visible]);

  const routeStationMarkers = useMemo(() => {
    if (filters.route === 'all') return [];
    return aggregateRouteStations(visible);
  }, [filters.route, visible]);

  const routeLegs = useMemo(() => {
    if (filters.route === 'all') return [];
    return buildRouteLegs(visible);
  }, [filters.route, visible]);

  const activeRouteLeg = useMemo(() => {
    if (!routeLegs.length) return null;
    return routeLegs[Math.min(routeLegIndex, routeLegs.length - 1)] || null;
  }, [routeLegIndex, routeLegs]);

  const selectedFeature = useMemo(() =>
    dataset.features.find(f => f.properties.id === selectedFeatureId) || null,
  [dataset.features, selectedFeatureId]);

  const selectedSiteContext = useMemo(() => {
    if (!selectedFeatureId) return null;
    return siteContext.features?.[selectedFeatureId] || null;
  }, [selectedFeatureId, siteContext.features]);

  useEffect(() => {
    if (!selectedFeatureId) return;
    const still = visible.some(f => f.properties.id === selectedFeatureId);
    if (!still) setSelectedFeatureId(null);
  }, [selectedFeatureId, visible]);

  useEffect(() => { setRouteLegIndex(0); }, [filters.route, routeStopLimit]);

  useEffect(() => {
    if (!routeLegs.length) { setRouteLegIndex(0); return; }
    if (routeLegIndex > routeLegs.length - 1) setRouteLegIndex(routeLegs.length - 1);
  }, [routeLegIndex, routeLegs]);

  useEffect(() => {
    if (filters.route === 'all' || visible.length < 2) {
      setRouteDirections({ status: 'idle', data: null, error: null });
      return;
    }
    const controller = new AbortController();
    const coordinates = visible.map(f => f.geometry.coordinates).filter(isValidRouteCoordinate)
      .map(([lon, lat]) => `${lon},${lat}`).join(';');
    if (!coordinates) {
      setRouteDirections({ status: 'error', data: null, error: 'No valid route coordinates' });
      return;
    }
    const url = `https://router.project-osrm.org/route/v1/foot/${coordinates}?overview=full&geometries=geojson&steps=true`;
    setRouteDirections({ status: 'loading', data: null, error: null });
    fetch(url, { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error(`Routing request failed with ${r.status}`); return r.json(); })
      .then(payload => {
        const route = payload?.routes?.[0];
        if (!route?.geometry?.coordinates?.length || !route?.legs?.length) throw new Error('No route geometry returned');
        const safe = route.geometry.coordinates.filter(isValidRouteCoordinate).map(([lon, lat]) => [lat, lon]);
        if (safe.length < 2) throw new Error('Returned route geometry was invalid');
        const legs = route.legs.map(leg => ({
          distanceM: Math.round(leg.distance || 0),
          durationMin: Math.max(1, Math.round((leg.duration || 0) / 60)),
          steps: (leg.steps || []).filter(s => s?.maneuver?.type !== 'arrive').map(s => ({
            instruction: formatRouteInstruction(s), street: stepStreetName(s),
            type: s?.maneuver?.type || 'continue', modifier: s?.maneuver?.modifier || null,
            distanceM: Math.max(1, Math.round(s.distance || 0)),
            durationMin: Math.max(1, Math.round((s.duration || 0) / 60))
          }))
        }));
        setRouteDirections({
          status: 'ready',
          data: {
            coordinates: safe,
            totalDistanceM: Math.round(route.distance || 0),
            totalDurationMin: Math.max(1, Math.round((route.duration || 0) / 60)),
            legs
          },
          error: null
        });
      })
      .catch(err => {
        if (controller.signal.aborted) return;
        setRouteDirections({ status: 'error', data: null, error: err.message || 'Routing unavailable' });
      });
    return () => controller.abort();
  }, [filters.route, visible]);

  const heroFeatures = useMemo(() => {
    const core = dataset.features.filter(f => f.properties.hidden_core);
    if (core.length) return core;
    return dataset.features.slice(0, 120);
  }, [dataset.features]);

  const openPlacesExplorer = useCallback(() => {
    setExperienceMode('places');
    setSidebarOpen(true);
    setRoutePanelCollapsed(false);
    setPersonaEntryVisible(false);
    window.setTimeout(() => setPersonaEntryVisible(true), 50);
    setSelectedFeatureId(null);
    setContextLayers(emptyContextLayers());
    setFilters(c => ({ ...c, route: 'all' }));
    setActivePanel(null);
    navigate('/explore');
    window.setTimeout(() => { mapApiRef.current?.fitVisible?.(); }, 400);
  }, [navigate]);

  const handlePersonaApply = useCallback(presetFilters => {
    if (presetFilters) setFilters(c => ({ ...c, ...presetFilters }));
    setSidebarOpen(true);
    window.setTimeout(() => {
      mapShellRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      mapApiRef.current?.fitVisible?.();
    }, 300);
  }, []);

  const openRouteGuide = useCallback((personaId = null) => {
    setExperienceMode('routes');
    setSidebarOpen(false);
    setRoutePanelCollapsed(false);
    let preferredRoute = 'all';
    if (personaId) {
      preferredRoute = Object.entries(dataset.metadata.routes || {}).find(([, r]) =>
        (r.recommended_for || []).includes(personaId))?.[0] || 'all';
      setRouteAudience(personaId);
    }
    setSelectedFeatureId(null);
    setContextLayers(emptyContextLayers());
    if (personaId) setFilters(c => ({ ...c, route: preferredRoute }));
    setActivePanel('routes');
    navigate('/explore');
    window.setTimeout(() => { mapApiRef.current?.fitVisible?.(); }, 400);
  }, [dataset.metadata.routes, navigate]);

  useEffect(() => {
    if (experienceMode !== 'routes' || activePanel !== 'routes') return;

    const timeoutId = window.setTimeout(() => {
      mapApiRef.current?.fitVisible?.();
    }, 140);

    return () => window.clearTimeout(timeoutId);
  }, [activePanel, experienceMode, routePanelCollapsed]);

  const HomePage = (
    <HeroLanding
      boundary={boundary}
      heroFeatures={heroFeatures}
      counts={counts}
      routeDefs={dataset.metadata.routes || {}}
      routeAudience={routeAudience}
      routePersonaCounts={routePersonaCounts}
      onChoosePersona={setRouteAudience}
      onExploreMap={() => navigate('/explore')}
      onOpenPlaces={openPlacesExplorer}
      onOpenRoutes={openRouteGuide}
      onOpenStories={() => navigate('/stories')}
      onOpenAbout={() => navigate('/about')}
    />
  );

  const ExplorePage = (
    <section className="explorer-section">
      <PersonaEntry
        visible={personaEntryVisible}
        onApply={handlePersonaApply}
        onOpenRoutes={openRouteGuide}
      />
      <div
        className={
          'app' +
          (experienceMode === 'routes' ? ' app-route-focus' : '') +
          (experienceMode === 'places' && !sidebarOpen ? ' app-sidebar-collapsed' : '')
        }
      >
        <CategoryMixPanel items={categoryComposition} total={visible.length} />
        <Sidebar
          counts={counts}
          filters={filters}
          setFilters={setFilters}
          boroughOptions={boroughOptions}
          boroughRanking={boroughRanking}
          categoryRanking={categoryRanking}
          sidebarOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onOpenPlaces={openPlacesExplorer}
          onOpenRoutes={openRouteGuide}
        />
        <div
          className={
            'map-shell' +
            (experienceMode === 'routes' && activePanel === 'routes' ? ' route-split' : '') +
            (experienceMode === 'routes' && activePanel === 'routes' && routePanelCollapsed ? ' route-split-collapsed' : '')
          }
          ref={mapShellRef}
        >
          <div className="map-stage">
            <HeritageMap
              features={visible}
              route={filters.route}
              routeOverlayOpen={experienceMode === 'routes' && activePanel === 'routes' && !routePanelCollapsed}
              routeDefs={dataset.metadata.routes || {}}
              routeLeg={activeRouteLeg}
              routeDirections={routeDirections.data}
              boundary={boundary}
              boroughBoundaries={boroughBoundaries}
              activeBorough={normalizeBoroughName(filters.borough)}
              routeStationMarkers={routeStationMarkers}
              selectedFeature={selectedFeature}
              selectedSiteContext={selectedSiteContext}
              siteContextById={siteContext.features || {}}
              activeContextLayers={contextLayers}
              onFeatureSelect={handleFeatureSelect}
              onClearSelection={handleClearSelection}
              onMapReady={handleMapReady}
            />
          </div>
          <ExplorerPanels
            activePanel={activePanel}
            setActivePanel={setActivePanel}
            routePanelCollapsed={routePanelCollapsed}
            setRoutePanelCollapsed={setRoutePanelCollapsed}
            experienceMode={experienceMode}
            visibleFeatures={visible}
            routeSourceFeatures={scopedFeatures}
            routeDefs={dataset.metadata.routes || {}}
            routeCounts={routeCounts}
            activeRoute={filters.route}
            routeStopLimit={routeStopLimit}
            setRouteStopLimit={setRouteStopLimit}
            routeLegIndex={routeLegIndex}
            setRouteLegIndex={setRouteLegIndex}
            routeAudience={routeAudience}
            setRouteAudience={setRouteAudience}
            routeDirections={routeDirections}
            onActivatePlacesMode={() => {
              setExperienceMode('places');
              setSidebarOpen(true);
              setRoutePanelCollapsed(false);
              setActivePanel(null);
              setSelectedFeatureId(null);
              setContextLayers(emptyContextLayers());
              setFilters({ hidden: 'core', category: 'all', context: 'all', borough: 'all', route: 'all', minEnv: 1, search: '' });
              setPersonaEntryVisible(false);
              window.setTimeout(() => {
                setPersonaEntryVisible(true);
                mapApiRef.current?.fitVisible?.();
              }, 50);
            }}
            onActivateRouteMode={() => setExperienceMode('routes')}
            allFeatures={dataset.features}
            customStops={customStops}
            setCustomStops={setCustomStops}
            onActivateCustomRoute={() => {
              setExperienceMode('routes');
              setRoutePanelCollapsed(false);
              setSelectedFeatureId(null);
              setContextLayers(emptyContextLayers());
              setFilters(c => ({ ...c, route: '__custom__' }));
              window.setTimeout(() => mapApiRef.current?.fitVisible?.(), 260);
            }}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => {
              setExperienceMode('places');
              setSidebarOpen(c => !c);
            }}
            onSetRoute={value => {
              setRoutePanelCollapsed(false);
              setSelectedFeatureId(null);
              setContextLayers(emptyContextLayers());
              setFilters(c => ({ ...c, route: value }));
            }}
            onSelectFeature={id => {
              setSelectedFeatureId(id);
              mapApiRef.current && mapApiRef.current.focusFeature(id);
            }}
          />
          {selectedFeature ? (
            <>
              <div className="context-toolbar">
                <div className="floating-toolbar-label">Context Layers</div>
                <button
                  type="button"
                  className="context-toggle context-toggle-master"
                  onClick={() =>
                    setContextLayers(c => {
                      const on = !Object.values(c).every(Boolean);
                      return { tourism: on, green: on, water: on, roads: on };
                    })
                  }
                >
                  {Object.values(contextLayers).every(Boolean) ? 'Hide all' : 'Show all'}
                </button>
                {[
                  ['tourism', 'OSM tourism'],
                  ['green', 'Green space'],
                  ['water', 'Water'],
                  ['roads', 'Major roads']
                ].map(([key, label]) => (
                  <React.Fragment key={key}>
                    {key === 'water' ? <span className="context-toolbar-break" aria-hidden="true" /> : null}
                    <button
                      type="button"
                      className={
                        'context-toggle' +
                        (contextLayers[key] ? ' active' : '') +
                        ` context-toggle-${key}` +
                        ((key === 'water' || key === 'roads') ? ' context-toggle-second-line' : '')
                      }
                      onClick={() => setContextLayers(c => ({ ...c, [key]: !c[key] }))}
                    >
                      {label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <ContextSummary
                selectedFeature={selectedFeature}
                selectedSiteContext={selectedSiteContext}
                activeContextLayers={contextLayers}
              />
            </>
          ) : null}
        </div>
      </div>
    </section>
  );

  const StoriesPage = (
    <StoryContributionSection
      boundary={boundary}
      onOpenPlaces={openPlacesExplorer}
      onOpenRoutes={openRouteGuide}
    />
  );

  const AboutPage = (
    <AboutSection
      counts={counts}
      routeCount={Object.keys(dataset.metadata.routes || {}).length}
    />
  );

  return (
    <>
      {!entered && <LoadingScreen onEnter={() => setEntered(true)} />}
      <div className="page-shell">
        {entered && <NavSidebar />}
        <Routes>
          <Route path="/" element={HomePage} />
          <Route path="/explore" element={ExplorePage} />
          <Route path="/stories" element={StoriesPage} />
          <Route path="/about" element={AboutPage} />
          <Route path="*" element={HomePage} />
        </Routes>
      </div>
    </>
  );
}

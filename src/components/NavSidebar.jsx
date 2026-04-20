import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const GREEN = '#2D5547';
const BG = '#FFFFFF';

const ITEMS = [
  { path: '/',        label: 'Home' },
  { path: '/explore', label: 'Explore' },
  { path: '/stories', label: 'Stories' },
  { path: '/about',   label: 'About' },
];

export default function NavSidebar() {
  const location = useLocation();
  const [hoveredPath, setHoveredPath] = useState(null);
  const isExplorePage = location.pathname === '/explore';


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 'auto',
        right: 32,
        zIndex: isExplorePage ? 120 : 9999,
        display: 'flex',
        gap: 4,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      {ITEMS.map((item) => {
        const active = location.pathname === item.path;
        const extended = active || hoveredPath === item.path;
        const tuckedOnExplore = isExplorePage && item.path === '/explore';
        const translateY = tuckedOnExplore
          ? `translateY(${hoveredPath === item.path ? '-22%' : '-36%'})`
          : (extended ? 'translateY(0)' : 'translateY(-72%)');
        const clipPath = tuckedOnExplore
          ? `inset(${hoveredPath === item.path ? '10px' : '16px'} 0 0 0 round 0 0 12px 12px)`
          : 'none';

        return (
          <Link
            key={item.path}
            to={item.path}
            onMouseEnter={() => setHoveredPath(item.path)}
            onMouseLeave={() => setHoveredPath(null)}
            style={{
              padding: '14px 26px 18px',
              background: active ? BG : GREEN,
              color: active ? GREEN : BG,
              fontSize: 11,
              letterSpacing: 2.5,
              fontWeight: 700,
              textDecoration: 'none',
              textTransform: 'uppercase',
              borderRadius: '0 0 12px 12px',
              boxShadow: active
                ? '0 6px 14px rgba(45, 85, 71, 0.22)'
                : '0 2px 8px rgba(45, 85, 71, 0.12)',
              userSelect: 'none',
              whiteSpace: 'nowrap',
              display: 'inline-block',
              transform: translateY,
              clipPath,
              transition:
                'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), clip-path 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), ' +
                'background 0.2s, color 0.2s, box-shadow 0.3s',
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

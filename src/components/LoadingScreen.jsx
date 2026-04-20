import { useState, useEffect } from 'react';

export default function LoadingScreen({ onEnter }) {
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);
  const [hover, setHover] = useState(false);
  const [closing, setClosing] = useState(false);
  const [showGemMap, setShowGemMap] = useState(false);

  const GREEN = '#2D5547';
  const GREEN_FAINT = 'rgba(45, 85, 71, 0.08)';
  const BG = '#FFFFFF';

  const FEATURED_AT = 90;
  const yOf = (at) => 12 + at * 0.8;
  const featuredY = yOf(FEATURED_AT);
  const featuredVisible = count >= FEATURED_AT;

  useEffect(() => {
    const duration = 4500;
    const steps = 100;
    const stepTime = duration / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= steps) {
        clearInterval(timer);
        setReady(true);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (featuredVisible && !showGemMap) {
      const t = setTimeout(() => setShowGemMap(true), 1200);
      return () => clearTimeout(t);
    }
  }, [featuredVisible, showGemMap]);

  const handleEnterClick = () => {
    if (!ready || closing) return;
    setClosing(true);
    setTimeout(() => onEnter(), 950);
  };

  const tags = [
    { at: 12, side: 'right', text: 'Walking through London' },
    { at: 30, side: 'left',  text: '1,028 blue plaques' },
    { at: 48, side: 'right', text: '120 hidden gems' },
    { at: 64, side: 'left',  text: "London's hidden heritage" },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: closing ? 'none' : 'auto',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        color: GREEN,
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes pulse-ring {
          0%   { transform: translate(-50%, 50%) scale(0.7); opacity: 0.65; }
          80%,
          100% { transform: translate(-50%, 50%) scale(2.6); opacity: 0; }
        }
        @keyframes bounce-down {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(3px); }
        }
        @keyframes line-breath {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.55; }
        }
      `}</style>

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '50%',
          height: '100%',
          background: BG,
          transform: closing ? 'translateX(-100%)' : 'translateX(0)',
          transition: 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)',
          zIndex: 1,
          borderRight: `1px solid ${GREEN_FAINT}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          background: BG,
          transform: closing ? 'translateX(100%)' : 'translateX(0)',
          transition: 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)',
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          opacity: closing ? 0 : 1,
          transition: 'opacity 0.35s ease-out',
          pointerEvents: closing ? 'none' : 'auto',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '4%',
            bottom: '12%',
            width: 1,
            background: GREEN_FAINT,
            transform: 'translateX(-50%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '12%',
            width: 1.5,
            height: `${count * 0.84}%`,
            background: GREEN,
            transform: 'translateX(-50%)',
            transition: 'height 0.08s linear',
            animation: ready ? 'none' : 'line-breath 2s ease-in-out infinite',
          }}
        />

        {tags.map((tag, i) => {
          const visible = count >= tag.at;
          const y = yOf(tag.at);
          const isLeft = tag.side === 'left';
          return (
            <div key={i}>
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: `${y}%`,
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: GREEN,
                  transform: 'translate(-50%, 50%)',
                  opacity: visible ? 1 : 0,
                  transition: 'opacity 0.4s ease-out',
                  zIndex: 3,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: `${y}%`,
                  transform: isLeft
                    ? `translate(calc(-100% - 30px), 50%) translateX(${visible ? 0 : -10}px)`
                    : `translate(30px, 50%) translateX(${visible ? 0 : 10}px)`,
                  opacity: visible ? 1 : 0,
                  transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                  fontSize: 12,
                  letterSpacing: 2.5,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                {tag.text}
              </div>
            </div>
          );
        })}

        {/* "We are storytellers" —— 线右侧 */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: `calc(${featuredY}% + 44px)`,
            transform: `translateX(40px) translateY(${featuredVisible ? 0 : 16}px)`,
            opacity: featuredVisible && !showGemMap ? 1 : 0,
            transition: 'opacity 0.6s ease-out, transform 0.9s ease-out',
            color: 'transparent',
            WebkitTextStroke: `1px ${GREEN}`,
            fontSize: 'clamp(22px, 3.6vw, 48px)',
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            letterSpacing: '-0.005em',
            lineHeight: 1.05,
            whiteSpace: 'nowrap',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          We are storytellers
        </div>

        {/* "GemMap" —— 线右侧 */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: `calc(${featuredY}% + 44px)`,
            transform: 'translateX(40px)',
            opacity: showGemMap ? 1 : 0,
            transition: 'opacity 0.8s ease-out',
            color: GREEN,
            fontSize: 'clamp(32px, 5vw, 68px)',
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          GemMap
        </div>

        {featuredVisible && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: `${featuredY}%`,
              width: ready ? 82 : 18,
              height: ready ? 82 : 18,
              borderRadius: '50%',
              border: `1.5px solid ${GREEN}`,
              animation: 'pulse-ring 2s ease-out infinite',
              transition:
                'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        )}

        <button
          onClick={handleEnterClick}
          disabled={!ready}
          onMouseEnter={() => ready && setHover(true)}
          onMouseLeave={() => ready && setHover(false)}
          style={{
            position: 'absolute',
            left: '50%',
            bottom: `${featuredY}%`,
            transform: `translate(-50%, 50%) scale(${hover ? 1.1 : 1})`,
            width: ready ? 82 : 14,
            height: ready ? 82 : 14,
            borderRadius: '50%',
            background: GREEN,
            color: '#fff',
            border: 'none',
            padding: 0,
            cursor: ready ? 'pointer' : 'default',
            fontFamily: 'inherit',
            fontSize: 13,
            letterSpacing: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            opacity: featuredVisible ? 1 : 0,
            boxShadow: ready ? '0 12px 36px rgba(45, 85, 71, 0.35)' : 'none',
            transition:
              'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), ' +
              'height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), ' +
              'opacity 0.4s, box-shadow 0.6s, ' +
              'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            overflow: 'hidden',
            zIndex: 4,
          }}
        >
          <span
            style={{
              opacity: ready ? 1 : 0,
              transition: 'opacity 0.35s 0.35s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <span>Enter</span>
            <span
              style={{
                fontSize: 11,
                display: 'inline-block',
                animation: 'bounce-down 1.6s ease-in-out infinite',
              }}
            >
              ↓
            </span>
          </span>
        </button>

        <div
          style={{
            position: 'absolute',
            bottom: 32,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: ready ? 0 : 0.55,
            transition: 'opacity 0.5s',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 12,
              letterSpacing: 3,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {String(count).padStart(3, '0')}%
          </div>
        </div>
      </div>
    </div>
  );
}
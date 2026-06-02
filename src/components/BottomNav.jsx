import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { screen: 'home',   icon: '🏠', label: '홈' },
  { screen: 'search', icon: '🔍', label: '검색' },
  { screen: 'vs',     icon: '⚡', label: 'VS배틀' },
  { screen: 'fav',    icon: '♡',  label: '찜' },
];

export default function BottomNav() {
  const { state, go } = useApp();
  const cur = ['home', 'search', 'vs', 'fav'].includes(state.screen) ? state.screen : null;

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 430,
      height: 'var(--nav-height)',
      background: 'var(--c-card)',
      borderTop: '1px solid var(--c-border)',
      display: 'flex',
      zIndex: 200,
    }}>
      {NAV_ITEMS.map(({ screen, icon, label }) => {
        const active = cur === screen;
        return (
          <button
            key={screen}
            onClick={() => go(screen)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              color: active ? 'var(--c-primary)' : 'var(--c-muted)',
              fontSize: 'var(--fs-label)',
              padding: '6px 4px',
              minHeight: 'var(--touch-min)',
            }}
          >
            <span style={{ fontSize: 22, lineHeight: 1 }}>{icon}</span>
            {label}
          </button>
        );
      })}
    </nav>
  );
}

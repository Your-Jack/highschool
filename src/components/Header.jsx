import { useApp } from '../context/AppContext';

export default function Header({ title, backScreen, backLabel, rightContent }) {
  const { go } = useApp();

  return (
    <div style={{
      background: 'var(--c-primary)',
      color: '#fff',
      padding: '0 var(--sp-4)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sp-2)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      height: 'var(--header-height)',
      flexShrink: 0,
    }}>
      {backScreen && (
        <button
          onClick={() => go(backScreen)}
          style={{
            color: '#fff',
            fontSize: 24,
            padding: '0 6px 0 0',
            lineHeight: 1,
            minWidth: 'var(--touch-min)',
            minHeight: 'var(--touch-min)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          ‹
        </button>
      )}
      <div style={{ flex: 1, fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)' }}>
        {title}
      </div>
      {rightContent}
    </div>
  );
}

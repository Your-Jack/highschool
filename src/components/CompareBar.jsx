import { useApp } from '../context/AppContext';

export default function CompareBar() {
  const { state, go, getSchool } = useApp();
  const { cmpList, screen } = state;

  if (cmpList.length === 0) return null;

  const names = cmpList.map(id => getSchool(id)?.name || '').join(', ');

  return (
    <div
      onClick={() => go('compare')}
      style={{
        position: 'fixed',
        bottom: 'var(--nav-height)',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 430,
        background: 'var(--c-primary)',
        color: '#fff',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        zIndex: 150,
        cursor: 'pointer',
      }}
    >
      <div style={{ flex: 1, fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        📊 {cmpList.length}개 비교 중 · {names}
      </div>
      <button
        style={{
          background: '#fff',
          color: 'var(--c-primary)',
          border: 'none',
          borderRadius: 'var(--r-sm)',
          padding: '6px 12px',
          fontWeight: 'var(--fw-bold)',
          fontSize: 'var(--fs-sm)',
          whiteSpace: 'nowrap',
        }}
      >
        비교하기 →
      </button>
    </div>
  );
}

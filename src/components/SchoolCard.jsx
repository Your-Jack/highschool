import Badge from './Badge';
import { useApp } from '../context/AppContext';

export default function SchoolCard({ school, showAddBtn = true }) {
  const { state, dispatch, goDetail, showToast } = useApp();
  const isFav = state.favs.includes(school.id);
  const isAdded = state.cmpList.includes(school.id);

  function handleToggleCmp(e) {
    e.stopPropagation();
    if (!isAdded && state.cmpList.length >= 3) {
      showToast('최대 3개까지 비교할 수 있어요');
      return;
    }
    dispatch({ type: 'TOGGLE_CMP', id: school.id });
    if (!isAdded) showToast(`${school.name} 비교 추가됨`);
  }

  function handleToggleFav(e) {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_FAV', id: school.id });
    showToast(isFav ? '찜 해제됨' : '찜 목록에 추가됨');
  }

  return (
    <div
      onClick={() => goDetail(school.id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '12px 16px',
        background: 'var(--c-card)',
        borderBottom: '1px solid var(--c-border)',
        cursor: 'pointer',
        transition: 'background var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent',
      }}
      onTouchStart={e => e.currentTarget.style.background = 'var(--c-divider)'}
      onTouchEnd={e => e.currentTarget.style.background = 'var(--c-card)'}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontWeight: 'var(--fw-bold)',
          fontSize: 'var(--fs-sm)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginBottom: 3,
        }}>
          {school.name}
        </div>
        <div style={{
          fontSize: 'var(--fs-xs)',
          color: 'var(--c-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          flexWrap: 'wrap',
        }}>
          <span>{school.region} {school.district}</span>
          <span>·</span>
          <Badge type={school.type} />
          <span>·</span>
          <span>{school.gender}</span>
        </div>
        {school.university && (
          <div style={{
            fontSize: 'var(--fs-xs)',
            fontWeight: 'var(--fw-bold)',
            color: 'var(--c-primary-mid)',
            marginTop: 2,
          }}>
            SKY {school.university.sky}%
          </div>
        )}
      </div>

      <div
        style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end', flexShrink: 0 }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={handleToggleFav}
          style={{ fontSize: 18, lineHeight: 1, padding: 2, minWidth: 32, minHeight: 32 }}
        >
          {isFav ? '♥' : '♡'}
        </button>
        {showAddBtn && (
          <button
            onClick={handleToggleCmp}
            style={{
              background: isAdded ? 'var(--c-primary)' : 'var(--c-primary-light)',
              color: isAdded ? '#fff' : 'var(--c-primary)',
              border: 'none',
              borderRadius: 'var(--r-sm)',
              padding: '3px 8px',
              fontSize: 'var(--fs-xs)',
              fontWeight: 'var(--fw-bold)',
              whiteSpace: 'nowrap',
              minHeight: 28,
            }}
          >
            {isAdded ? '✓추가됨' : '+비교'}
          </button>
        )}
      </div>
    </div>
  );
}

import { useApp } from '../context/AppContext';
import SchoolCard from '../components/SchoolCard';

const TYPES = ['전체', '과학고', '외고', '자사고', '국제고', '일반고', '예술고', '체육고', '마이스터고'];
const REGIONS = ['전체', '서울', '경기'];

export default function SearchScreen() {
  const { state, dispatch } = useApp();
  const { query, region, type } = state.search;
  const { schools } = state;

  const filtered = schools.filter(s => {
    const rOk = !region || s.region === region;
    const tOk = !type || s.type === type;
    const qOk = !query || s.name.includes(query) || s.district.includes(query);
    return rOk && tOk && qOk;
  }).sort((a, b) => a.name.localeCompare(b.name, 'ko'));

  function setSearch(key, val) {
    dispatch({ type: 'SET_SEARCH', payload: { [key]: val } });
  }

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 60px)' }}>
      {/* 검색창 */}
      <div style={{
        padding: '10px 14px',
        background: 'var(--c-card)',
        borderBottom: '1px solid var(--c-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <input
          type="text"
          placeholder="학교명·지역명 검색 (예: 용인, 분당)"
          value={query}
          onChange={e => setSearch('query', e.target.value)}
          style={{
            width: '100%',
            padding: '9px 14px',
            border: '1.5px solid var(--c-border)',
            borderRadius: 'var(--r-pill)',
            fontSize: 16,
            outline: 'none',
            background: 'var(--c-bg)',
            color: 'var(--c-text)',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--c-primary)'}
          onBlur={e => e.target.style.borderColor = 'var(--c-border)'}
        />
      </div>

      {/* 지역 필터 */}
      <ChipBar
        items={REGIONS}
        active={region || '전체'}
        onSelect={v => setSearch('region', v === '전체' ? '' : v)}
      />

      {/* 유형 필터 */}
      <ChipBar
        items={TYPES}
        active={type || '전체'}
        onSelect={v => setSearch('type', v === '전체' ? '' : v)}
      />

      <div style={{ padding: '6px 14px 4px', fontSize: 'var(--fs-xs)', color: 'var(--c-muted)' }}>
        {filtered.length}개 학교
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        filtered.map(s => <SchoolCard key={s.id} school={s} />)
      )}
    </div>
  );
}

function ChipBar({ items, active, onSelect }) {
  return (
    <div style={{
      padding: '8px 14px',
      background: 'var(--c-card)',
      borderBottom: '1px solid var(--c-border)',
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
    }}>
      {items.map(v => (
        <button
          key={v}
          onClick={() => onSelect(v)}
          style={{
            padding: '5px 12px',
            borderRadius: 'var(--r-pill)',
            fontSize: 'var(--fs-sm)',
            border: '1.5px solid',
            borderColor: active === v ? 'var(--c-primary)' : 'var(--c-border)',
            background: active === v ? 'var(--c-primary)' : 'var(--c-card)',
            color: active === v ? '#fff' : 'var(--c-muted)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            fontWeight: active === v ? 'var(--fw-bold)' : 'var(--fw-regular)',
          }}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--c-muted)' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
      <div style={{ fontWeight: 'var(--fw-bold)', marginBottom: 4 }}>검색 결과가 없어요</div>
      <div style={{ fontSize: 'var(--fs-sm)' }}>다른 검색어나 필터를 시도해보세요</div>
    </div>
  );
}

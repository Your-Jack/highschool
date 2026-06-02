import { useState } from 'react';
import { useApp } from '../context/AppContext';
import SchoolCard from '../components/SchoolCard';

const TYPE_TILES = [
  { icon: '🔬', label: '과학고', bg: '#fef3c7', color: '#92400e' },
  { icon: '🌐', label: '외고',   bg: '#d1fae5', color: '#065f46' },
  { icon: '⭐', label: '자사고', bg: '#ede9fe', color: '#5b21b6' },
  { icon: '🌏', label: '국제고', bg: '#fee2e2', color: '#991b1b' },
  { icon: '🏫', label: '일반고', bg: '#f1f5f9', color: '#475569' },
  { icon: '📋', label: '전체보기', bg: 'var(--c-primary-light)', color: 'var(--c-primary)' },
];

export default function HomeScreen() {
  const { state, go, dispatch } = useApp();
  const { schools } = state;
  const [q, setQ] = useState('');

  function handleSearch() {
    dispatch({ type: 'SET_SEARCH', payload: { query: q, region: '', type: '' } });
    go('search');
  }

  function handleTypeTile(label) {
    dispatch({ type: 'SET_SEARCH', payload: { query: '', region: '', type: label === '전체보기' ? '' : label } });
    go('search');
  }

  const featured = schools.filter(s => ['과학고', '외고', '국제고'].includes(s.type)).slice(0, 5);
  const topJaesa = schools.filter(s => s.type === '자사고').slice(0, 5);

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--c-primary), var(--c-primary-mid))',
        color: '#fff',
        padding: '28px 16px 48px',
      }}>
        <div style={{ fontFamily: 'var(--font-battle)', fontSize: 'var(--fs-display)', letterSpacing: '-0.5px', marginBottom: 4 }}>
          HighVS ⚡
        </div>
        <div style={{ fontSize: 'var(--fs-sm)', opacity: 0.85 }}>
          서울·경기 고등학교 비교 앱
        </div>
      </div>

      {/* 검색 카드 */}
      <div style={{
        margin: '-20px 14px 0',
        background: 'var(--c-card)',
        borderRadius: 'var(--r-xl)',
        padding: 12,
        boxShadow: 'var(--sh-3)',
        display: 'flex',
        gap: 8,
        position: 'relative',
        zIndex: 1,
      }}>
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="학교 이름 또는 지역 검색"
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            fontSize: 16,
            background: 'transparent',
            color: 'var(--c-text)',
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            background: 'var(--c-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--r-md)',
            padding: '8px 14px',
            fontWeight: 'var(--fw-bold)',
            fontSize: 'var(--fs-sm)',
            boxShadow: 'var(--sh-btn)',
          }}
        >
          검색
        </button>
      </div>

      <div style={{ padding: '24px 14px 8px' }}>
        {/* 학교 유형 타일 */}
        <div style={{ fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)', marginBottom: 12 }}>
          학교 유형별 보기
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 20 }}>
          {TYPE_TILES.map(({ icon, label, bg, color }) => (
            <div
              key={label}
              onClick={() => handleTypeTile(label)}
              style={{
                background: 'var(--c-card)',
                border: '1.5px solid var(--c-border)',
                borderRadius: 'var(--r-lg)',
                padding: '14px 8px',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 26, marginBottom: 5 }}>{icon}</div>
              <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 'var(--fw-bold)' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* VS 배틀 배너 */}
        <div
          onClick={() => go('vs')}
          style={{
            background: 'linear-gradient(135deg, var(--c-battle-win), var(--c-battle-b))',
            borderRadius: 'var(--r-lg)',
            padding: 18,
            color: '#fff',
            cursor: 'pointer',
            marginBottom: 20,
          }}
        >
          <div style={{ fontFamily: 'var(--font-battle)', fontSize: 'var(--fs-h1)', marginBottom: 4 }}>
            ⚡ VS 배틀 시작
          </div>
          <div style={{ fontSize: 'var(--fs-sm)', opacity: 0.9, marginBottom: 12 }}>
            내가 원하는 기준으로 두 학교를 직접 대결!
          </div>
          <div style={{
            background: 'rgba(255,255,255,.25)',
            borderRadius: 'var(--r-sm)',
            padding: '6px 12px',
            fontSize: 'var(--fs-sm)',
            fontWeight: 'var(--fw-bold)',
            display: 'inline-block',
          }}>
            배틀하러 가기 →
          </div>
        </div>

        {/* 인기 특목고 */}
        <div style={{ fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)', marginBottom: 8 }}>
          인기 특목고
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        {featured.map(s => <SchoolCard key={s.id} school={s} />)}
      </div>

      <div style={{ padding: '8px 14px 8px' }}>
        <div style={{ fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)', marginBottom: 8 }}>
          주요 자사고
        </div>
      </div>

      <div>
        {topJaesa.map(s => <SchoolCard key={s.id} school={s} />)}
      </div>
    </div>
  );
}

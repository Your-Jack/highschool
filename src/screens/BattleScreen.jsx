import { useApp } from '../context/AppContext';
import { BATTLE_ITEMS } from '../data/battleItems';
import Badge from '../components/Badge';

export default function BattleScreen() {
  const { state } = useApp();
  const { vsState } = state;

  if (vsState.step === 1) return <Step1 />;
  if (vsState.step === 2) return <SchoolPicker team="A" />;
  if (vsState.step === 3) return <SchoolPicker team="B" />;
  return <Result />;
}

/* ── Step 1: 기준 선택 ─────────────────────────────────── */
function Step1() {
  const { state, dispatch, showToast } = useApp();
  const { items } = state.vsState;

  function toggle(id) {
    const next = items.includes(id) ? items.filter(x => x !== id) : [...items, id];
    dispatch({ type: 'SET_VS', payload: { items: next } });
  }

  function goNext() {
    if (!items.length) { showToast('항목을 선택해주세요'); return; }
    dispatch({ type: 'SET_VS', payload: { step: 2 } });
  }

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
      <div style={{
        background: 'linear-gradient(135deg, var(--c-battle-a), var(--c-battle-b))',
        color: '#fff',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        height: 'var(--header-height)',
      }}>
        <div style={{ fontFamily: 'var(--font-battle)', fontSize: 18 }}>⚡ VS 배틀</div>
      </div>

      <div style={{ padding: '18px 14px' }}>
        <div style={{ fontSize: 'var(--fs-h1)', fontWeight: 'var(--fw-black)', marginBottom: 4 }}>
          어떤 기준으로 비교할까요?
        </div>
        <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', marginBottom: 18 }}>
          항목을 하나 이상 선택하세요
        </div>

        {BATTLE_ITEMS.map(b => {
          const on = items.includes(b.id);
          return (
            <div
              key={b.id}
              onClick={() => toggle(b.id)}
              style={{
                border: `2px solid ${on ? 'var(--c-battle-win)' : 'var(--c-border)'}`,
                background: on ? '#fffbeb' : 'var(--c-card)',
                borderRadius: 'var(--r-lg)',
                padding: 14,
                marginBottom: 10,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                transition: `all var(--dur-fast)`,
              }}
            >
              <span style={{ fontSize: 26 }}>{b.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-h3)' }}>{b.label}</div>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', marginTop: 2 }}>{b.desc}</div>
              </div>
              <span style={{ fontSize: 22 }}>{on ? '✅' : '⬜'}</span>
            </div>
          );
        })}

        <button
          onClick={goNext}
          style={{
            width: '100%',
            background: 'var(--c-battle-win)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--r-lg)',
            padding: 14,
            fontSize: 'var(--fs-h3)',
            fontWeight: 'var(--fw-black)',
            marginTop: 6,
            boxShadow: '0 4px 14px rgba(245,158,11,.35)',
          }}
        >
          다음 → A팀 학교 선택
        </button>
      </div>
    </div>
  );
}

/* ── Step 2 & 3: 학교 선택 ─────────────────────────────── */
function SchoolPicker({ team }) {
  const { state, dispatch } = useApp();
  const { vsState, schools } = state;
  const searchKey = team === 'A' ? 'searchA' : 'searchB';
  const q = vsState[searchKey] || '';

  const filtered = schools.filter(s =>
    !q || s.name.includes(q) || s.district.includes(q)
  ).slice(0, 30);

  const isA = team === 'A';
  const teamColor = isA ? 'var(--c-battle-a)' : 'var(--c-battle-b)';

  function setSearch(val) {
    dispatch({ type: 'SET_VS', payload: { [searchKey]: val } });
  }

  function selectSchool(id) {
    const key = isA ? 'schoolA' : 'schoolB';
    const nextStep = isA ? 3 : 4;
    dispatch({ type: 'SET_VS', payload: { [key]: id, step: nextStep } });
    window.scrollTo(0, 0);
  }

  function goBack() {
    dispatch({ type: 'SET_VS', payload: { step: isA ? 1 : 2 } });
  }

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
      {/* 헤더 */}
      <div style={{
        background: 'var(--c-primary)',
        color: '#fff',
        padding: '0 var(--sp-4)',
        display: 'flex',
        alignItems: 'center',
        height: 'var(--header-height)',
      }}>
        <button onClick={goBack} style={{ color: '#fff', fontSize: 24, padding: '0 6px 0 0', lineHeight: 1, minWidth: 44, minHeight: 44, display: 'flex', alignItems: 'center' }}>‹</button>
        <div style={{ flex: 1, fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)' }}>
          {isA ? 'A팀' : 'B팀'} 학교를 선택하세요
        </div>
      </div>

      {/* 팀 배너 */}
      <div style={{ background: teamColor, color: '#fff', padding: '10px 14px', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)' }}>
        {isA ? '🔵 A팀' : '🔴 B팀'} 선택 중
      </div>

      {/* 검색 */}
      <div style={{ padding: '10px 14px', background: 'var(--c-card)', borderBottom: '1px solid var(--c-border)' }}>
        <input
          type="text"
          placeholder="학교 검색..."
          value={q}
          onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '9px 14px', border: '1.5px solid var(--c-border)', borderRadius: 'var(--r-pill)', fontSize: 16, outline: 'none', background: 'var(--c-bg)' }}
          onFocus={e => e.target.style.borderColor = teamColor}
          onBlur={e => e.target.style.borderColor = 'var(--c-border)'}
        />
      </div>

      {filtered.map(s => (
        <div
          key={s.id}
          onClick={() => selectSchool(s.id)}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'var(--c-card)', borderBottom: '1px solid var(--c-border)', cursor: 'pointer' }}
          onTouchStart={e => e.currentTarget.style.background = 'var(--c-divider)'}
          onTouchEnd={e => e.currentTarget.style.background = 'var(--c-card)'}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-sm)', marginBottom: 2 }}>{s.name}</div>
            <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--c-muted)', display: 'flex', gap: 4 }}>
              <span>{s.region} {s.district}</span>
              <span>·</span>
              <Badge type={s.type} />
            </div>
            {s.university && (
              <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 'var(--fw-bold)', color: 'var(--c-primary-mid)', marginTop: 2 }}>
                SKY {s.university.sky}%
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Step 4: 결과 ──────────────────────────────────────── */
function Result() {
  const { state, dispatch, go, getSchool } = useApp();
  const { vsState } = state;
  const sa = getSchool(vsState.schoolA);
  const sb = getSchool(vsState.schoolB);

  if (!sa || !sb) {
    dispatch({ type: 'RESET_VS' });
    return null;
  }

  const items = BATTLE_ITEMS.filter(b => vsState.items.includes(b.id));
  let winA = 0, winB = 0;

  const rounds = items.map(b => {
    const va = b.fn(sa);
    const vb = b.fn(sb);
    if (va === null || vb === null) return { b, va, vb, winner: null };
    const aWins = b.higherWins ? va > vb : va < vb;
    const bWins = b.higherWins ? vb > va : vb < va;
    if (aWins) winA++;
    else if (bWins) winB++;
    return { b, va, vb, winner: aWins ? 'A' : bWins ? 'B' : null };
  });

  const overall = winA > winB ? 'A' : winB > winA ? 'B' : null;
  const winner = overall === 'A' ? sa : overall === 'B' ? sb : null;

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
      {/* 헤더 */}
      <div style={{
        background: 'linear-gradient(135deg, var(--c-battle-a), var(--c-battle-b))',
        color: '#fff',
        padding: '0 var(--sp-4)',
        display: 'flex',
        alignItems: 'center',
        height: 'var(--header-height)',
      }}>
        <button onClick={() => dispatch({ type: 'RESET_VS' })} style={{ color: '#fff', fontSize: 24, padding: '0 6px 0 0', lineHeight: 1, minWidth: 44, minHeight: 44, display: 'flex', alignItems: 'center' }}>‹</button>
        <div style={{ flex: 1, fontFamily: 'var(--font-battle)', fontSize: 18 }}>⚡ VS 배틀 결과</div>
      </div>

      {/* 최종 결과 */}
      <div style={{
        background: winner ? 'linear-gradient(135deg, #1e293b, #334155)' : 'var(--c-card)',
        color: winner ? '#fff' : 'var(--c-text)',
        padding: '20px 14px',
        textAlign: 'center',
      }}>
        {winner ? (
          <>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🏆</div>
            <div style={{ fontFamily: 'var(--font-battle)', fontSize: 'var(--fs-display)', color: 'var(--c-battle-win)', marginBottom: 4 }}>
              {winner.name}
            </div>
            <div style={{ fontSize: 'var(--fs-sm)', opacity: 0.8 }}>
              {winA}승 vs {winB}승 · {overall === 'A' ? 'A' : 'B'}팀 승리!
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🤝</div>
            <div style={{ fontFamily: 'var(--font-battle)', fontSize: 'var(--fs-h1)' }}>무승부!</div>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', marginTop: 4 }}>
              {winA}승 vs {winB}승 · 비겼어요
            </div>
          </>
        )}
      </div>

      {/* 항목별 대결 */}
      <div style={{ padding: '0 14px' }}>
        {/* 학교 이름 라벨 */}
        <div style={{ display: 'flex', gap: 8, padding: '12px 0 4px' }}>
          <div style={{ flex: 1, textAlign: 'center', fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-sm)', color: 'var(--c-battle-a)' }}>🔵 {sa.name}</div>
          <div style={{ width: 60 }} />
          <div style={{ flex: 1, textAlign: 'center', fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-sm)', color: 'var(--c-battle-b)' }}>🔴 {sb.name}</div>
        </div>

        {rounds.map(({ b, va, vb, winner: w }) => {
          const total = (va ?? 0) + (vb ?? 0) || 1;
          const pctA = Math.round(((va ?? 0) / total) * 100);
          const pctB = 100 - pctA;
          return (
            <div key={b.id} style={{ marginBottom: 16 }}>
              <div style={{ textAlign: 'center', fontSize: 'var(--fs-xs)', color: 'var(--c-muted)', marginBottom: 6 }}>
                {b.icon} {b.label}
              </div>
              {/* 값 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: w === 'A' ? 'var(--fw-bold)' : 'var(--fw-regular)', color: w === 'A' ? 'var(--c-battle-a)' : 'var(--c-text)' }}>
                  {va !== null ? `${va}${b.unit}` : '-'}{w === 'A' ? ' 🏆' : ''}
                </span>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: w === 'B' ? 'var(--fw-bold)' : 'var(--fw-regular)', color: w === 'B' ? 'var(--c-battle-b)' : 'var(--c-text)' }}>
                  {w === 'B' ? '🏆 ' : ''}{vb !== null ? `${vb}${b.unit}` : '-'}
                </span>
              </div>
              {/* 바 */}
              <div style={{ display: 'flex', height: 10, borderRadius: 'var(--r-pill)', overflow: 'hidden', background: 'var(--c-bg)' }}>
                <div style={{ width: `${pctA}%`, background: w === 'A' ? 'var(--c-battle-a)' : 'var(--c-battle-a)88', transition: 'width 0.6s var(--ease-out)' }} />
                <div style={{ width: `${pctB}%`, background: w === 'B' ? 'var(--c-battle-b)' : 'var(--c-battle-b)88', transition: 'width 0.6s var(--ease-out)' }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* 면책 */}
      <div style={{ margin: '4px 14px 16px', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 'var(--r-md)', padding: 12 }}>
        <div style={{ fontSize: 'var(--fs-xs)', color: '#9a3412' }}>
          ⚠️ 위 결과는 참고용 예시 데이터를 기반으로 합니다. 정확한 입시 결과는 학교알리미(schoolinfo.go.kr)를 확인하세요.
        </div>
      </div>

      {/* 액션 */}
      <div style={{ padding: '0 14px', display: 'flex', gap: 8 }}>
        <button
          onClick={() => dispatch({ type: 'RESET_VS' })}
          style={{ flex: 1, padding: 14, background: 'var(--c-battle-win)', color: '#fff', border: 'none', borderRadius: 'var(--r-lg)', fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-sm)' }}
        >
          🔄 다시 배틀
        </button>
        <button
          onClick={() => go('search')}
          style={{ flex: 1, padding: 14, background: 'var(--c-bg)', color: 'var(--c-muted)', border: 'none', borderRadius: 'var(--r-lg)', fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-sm)' }}
        >
          학교 검색
        </button>
      </div>
    </div>
  );
}

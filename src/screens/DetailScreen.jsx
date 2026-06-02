import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { getTotalStudents } from '../data/schools';
import Badge from '../components/Badge';

Chart.register(...registerables);

export default function DetailScreen() {
  const { state, dispatch, go, goDetail, showToast, getSchool } = useApp();
  const s = getSchool(state.detailId);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const isFav = s ? state.favs.includes(s.id) : false;
  const isAdded = s ? state.cmpList.includes(s.id) : false;
  const total = s ? getTotalStudents(s) : null;

  useEffect(() => {
    if (!s?.students || !chartRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();

    const grades = ['grade1', 'grade2', 'grade3'].filter(g => s.students[g]);
    chartInstance.current = new Chart(chartRef.current, {
      type: 'bar',
      data: {
        labels: grades.map((_, i) => `${i + 1}학년`),
        datasets: [
          {
            label: '남학생',
            data: grades.map(g => s.students[g].male),
            backgroundColor: '#3b82f688',
            borderRadius: 4,
          },
          {
            label: '여학생',
            data: grades.map(g => s.students[g].female),
            backgroundColor: '#ec489988',
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { font: { size: 11 } } } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: { beginAtZero: true, ticks: { font: { size: 11 } }, grid: { color: '#f1f5f9' } },
        },
      },
    });

    return () => { if (chartInstance.current) chartInstance.current.destroy(); };
  }, [s?.id]);

  if (!s) return null;

  function handleFav() {
    dispatch({ type: 'TOGGLE_FAV', id: s.id });
    showToast(isFav ? '찜 해제됨' : '찜 목록에 추가됨');
  }

  function handleCmp() {
    if (!isAdded && state.cmpList.length >= 3) {
      showToast('최대 3개까지 비교할 수 있어요');
      return;
    }
    dispatch({ type: 'TOGGLE_CMP', id: s.id });
    showToast(isAdded ? '비교 목록에서 제거됨' : `${s.name} 비교 추가됨`);
  }

  function handleVS() {
    dispatch({ type: 'SET_VS', payload: { step: 2, items: ['sky', 'med'], schoolA: s.id } });
    go('vs');
  }

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 60px)' }}>
      {/* 헤더 */}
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
      }}>
        <button
          onClick={() => go('search')}
          style={{ color: '#fff', fontSize: 24, padding: '0 6px 0 0', lineHeight: 1, minWidth: 44, minHeight: 44, display: 'flex', alignItems: 'center' }}
        >
          ‹
        </button>
        <div style={{ flex: 1, fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {s.name}
        </div>
        <button
          onClick={handleFav}
          style={{ color: '#fff', fontSize: 22, padding: 2, minWidth: 44, minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {isFav ? '♥' : '♡'}
        </button>
      </div>

      {/* 학교 배너 */}
      <div style={{
        background: 'linear-gradient(135deg, var(--c-primary), var(--c-primary-mid))',
        color: '#fff',
        padding: '14px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Badge type={s.type} />
          <span style={{ fontSize: 'var(--fs-sm)', opacity: 0.85 }}>
            {s.gender} · {s.region} {s.district} · {s.tuition}
          </span>
        </div>
        {s.established && (
          <div style={{ fontSize: 'var(--fs-xs)', opacity: 0.7 }}>설립 {s.established}년</div>
        )}
      </div>

      <div style={{ padding: 14 }}>
        {/* 핵심 입시 결과 */}
        {s.university ? (
          <>
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', marginBottom: 10 }}>핵심 입시 결과</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
              {[
                { val: `${s.university.sky}%`, label: 'SKY 합격' },
                { val: `${s.university.medical}%`, label: '의대 합격' },
                { val: `${s.university.top10}%`, label: '상위10대학' },
                { val: `${s.university.overseas}%`, label: '해외대학' },
              ].map(({ val, label }) => (
                <div key={label} style={{ flex: 1, background: 'var(--c-bg)', borderRadius: 'var(--r-md)', padding: '10px 6px', textAlign: 'center' }}>
                  <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--c-primary)' }}>{val}</div>
                  <div style={{ fontSize: 'var(--fs-label)', color: 'var(--c-muted)', marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 'var(--fs-label)', color: 'var(--c-muted)', marginBottom: 14 }}>
              ⚠️ 졸업생 대비 비율 · 참고용 예시 데이터
            </div>
          </>
        ) : (
          <div style={{ color: 'var(--c-muted)', fontSize: 'var(--fs-sm)', padding: '8px 0 14px' }}>
            입시 데이터가 없습니다. 학교알리미를 확인하세요.
          </div>
        )}

        <Divider />

        {/* 학교 특징 */}
        {s.features && (
          <>
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', marginBottom: 6 }}>학교 특징</div>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', marginBottom: 14 }}>{s.features}</div>
          </>
        )}

        {/* 주요 프로그램 */}
        {s.programs?.length > 0 && (
          <>
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', marginBottom: 8 }}>주요 프로그램</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
              {s.programs.map(p => (
                <span key={p} style={{
                  background: 'var(--c-primary-light)',
                  color: 'var(--c-primary)',
                  padding: '4px 10px',
                  borderRadius: 'var(--r-pill)',
                  fontSize: 'var(--fs-xs)',
                }}>
                  {p}
                </span>
              ))}
            </div>
          </>
        )}

        {/* 교통 */}
        {s.subway && (
          <div style={{
            background: 'var(--c-primary-light)',
            borderRadius: 'var(--r-md)',
            padding: '10px 12px',
            fontSize: 'var(--fs-sm)',
            color: 'var(--c-primary)',
            marginBottom: 14,
          }}>
            🚇 {s.subway}
          </div>
        )}

        {/* 재학생 차트 */}
        {s.students && (
          <>
            <Divider />
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', marginBottom: 4 }}>
              학년별 재학생 수 <span style={{ fontWeight: 400, color: 'var(--c-muted)', fontSize: 'var(--fs-xs)' }}>(총 {total}명)</span>
            </div>
            <div style={{ position: 'relative', height: 180, margin: '10px 0' }}>
              <canvas ref={chartRef} />
            </div>
          </>
        )}

        <Divider />

        {/* 액션 버튼 */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <button
            onClick={handleFav}
            style={{ flex: 1, padding: '11px 8px', borderRadius: 'var(--r-md)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', border: '1.5px solid var(--c-primary)', background: '#fff', color: 'var(--c-primary)' }}
          >
            {isFav ? '♥ 찜됨' : '♡ 찜하기'}
          </button>
          <button
            onClick={handleCmp}
            style={{ flex: 1, padding: '11px 8px', borderRadius: 'var(--r-md)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', background: isAdded ? 'var(--c-bg)' : 'var(--c-primary)', color: isAdded ? 'var(--c-muted)' : '#fff', border: 'none' }}
          >
            {isAdded ? '✓비교중' : '+비교추가'}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={handleVS}
            style={{ flex: 1, padding: '11px 8px', borderRadius: 'var(--r-md)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', background: 'var(--c-battle-win)', color: '#fff', border: 'none' }}
          >
            ⚡ VS 배틀
          </button>
          <a
            href="https://www.schoolinfo.go.kr"
            target="_blank"
            rel="noopener noreferrer"
            style={{ flex: 1, padding: '11px 8px', borderRadius: 'var(--r-md)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', background: 'var(--c-bg)', color: 'var(--c-muted)', border: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            🔗 학교알리미
          </a>
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ height: 8, background: 'var(--c-divider)', margin: '0 -14px 14px' }} />;
}

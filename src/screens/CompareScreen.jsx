import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';
import Header from '../components/Header';

Chart.register(...registerables);

const COLS = ['#2563eb', '#10b981', '#f59e0b'];

const ROWS = [
  ['유형',     s => <Badge type={s.type} />,                   false],
  ['성별',     s => s.gender,                                   false],
  ['지역',     s => `${s.region} ${s.district}`,                false],
  ['재단',     s => s.tuition,                                  false],
  ['SKY',      s => s.university ? `${s.university.sky}%` : '-', true],
  ['의대',     s => s.university ? `${s.university.medical}%` : '-', true],
  ['상위10대', s => s.university ? `${s.university.top10}%` : '-', true],
  ['해외대',   s => s.university ? `${s.university.overseas}%` : '-', true],
  ['교통',     s => s.subway || '-',                            false],
];

export default function CompareScreen() {
  const { state, dispatch, go, getSchool } = useApp();
  const { cmpList } = state;
  const schools = cmpList.map(id => getSchool(id)).filter(Boolean);
  const radarRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!radarRef.current || !schools.some(s => s.university)) return;
    if (chartInstance.current) chartInstance.current.destroy();

    chartInstance.current = new Chart(radarRef.current, {
      type: 'radar',
      data: {
        labels: ['SKY(%)', '의대(%)', '상위10대(%)', '해외대(%)'],
        datasets: schools.filter(s => s.university).map((s, i) => ({
          label: s.name,
          data: [s.university.sky, s.university.medical, s.university.top10, s.university.overseas],
          backgroundColor: COLS[i] + '33',
          borderColor: COLS[i],
          borderWidth: 2,
          pointRadius: 4,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { font: { size: 11 } } } },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: { stepSize: 25, font: { size: 9 } },
            grid: { color: '#e2e8f0' },
            pointLabels: { font: { size: 11 } },
          },
        },
      },
    });

    return () => { if (chartInstance.current) chartInstance.current.destroy(); };
  }, [cmpList.join(',')]);

  if (schools.length === 0) {
    return (
      <div style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
        <Header title="학교 비교" backScreen="search" />
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--c-muted)' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📊</div>
          <div style={{ fontWeight: 'var(--fw-bold)', marginBottom: 4 }}>비교할 학교가 없어요</div>
          <div style={{ fontSize: 'var(--fs-sm)' }}>검색에서 학교를 추가해보세요</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
      <Header title={`학교 비교 (${schools.length}개)`} backScreen="search" />

      {/* 비교 학교 슬롯 */}
      <div style={{
        padding: '12px 14px',
        background: 'var(--c-card)',
        borderBottom: '1px solid var(--c-border)',
        display: 'flex',
        gap: 8,
      }}>
        {schools.map((s, i) => (
          <div key={s.id} style={{
            flex: 1,
            background: COLS[i] + '18',
            border: `2px solid ${COLS[i]}`,
            borderRadius: 'var(--r-md)',
            padding: 8,
            position: 'relative',
          }}>
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', color: COLS[i] }}>{s.name}</div>
            <div style={{ fontSize: 'var(--fs-label)', marginTop: 2 }}><Badge type={s.type} /></div>
            <button
              onClick={() => dispatch({ type: 'REMOVE_CMP', id: s.id })}
              style={{ position: 'absolute', top: 4, right: 4, color: 'var(--c-muted)', fontSize: 14 }}
            >
              ×
            </button>
          </div>
        ))}
        {schools.length < 3 && (
          <div
            onClick={() => go('search')}
            style={{
              flex: 1,
              border: '2px dashed var(--c-border)',
              borderRadius: 'var(--r-md)',
              padding: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--c-muted)',
              fontSize: 'var(--fs-sm)',
            }}
          >
            + 추가
          </div>
        )}
      </div>

      {/* 비교 표 */}
      <div style={{ overflowX: 'auto', background: 'var(--c-card)', marginBottom: 10 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ padding: '8px 10px', fontSize: 'var(--fs-xs)', color: 'var(--c-muted)', background: 'var(--c-bg)', width: 70, textAlign: 'left' }}>항목</th>
              {schools.map((s, i) => (
                <th key={s.id} style={{ padding: '8px 10px', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', color: COLS[i], textAlign: 'center' }}>
                  {s.name.length > 5 ? s.name.slice(0, 4) + '…' : s.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, fn, compare]) => {
              const vals = schools.map(fn);
              const nums = compare ? vals.map(v => parseFloat(String(v)) || 0) : null;
              const maxIdx = nums ? nums.indexOf(Math.max(...nums)) : -1;
              return (
                <tr key={label}>
                  <td style={{ padding: '7px 10px', fontSize: 'var(--fs-xs)', color: 'var(--c-muted)', background: 'var(--c-bg)', fontWeight: 'var(--fw-bold)' }}>{label}</td>
                  {schools.map((s, i) => {
                    const isWin = compare && maxIdx === i && nums.filter((n, j) => n === nums[maxIdx] && j !== i).length === 0;
                    return (
                      <td key={s.id} style={{ padding: '7px 10px', fontSize: 'var(--fs-sm)', textAlign: 'center', fontWeight: isWin ? 800 : 400, color: isWin ? 'var(--c-success)' : 'var(--c-text)' }}>
                        {fn(s)}{isWin ? ' 🏆' : ''}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 레이더 차트 */}
      {schools.some(s => s.university) && (
        <div style={{ padding: '0 14px 14px' }}>
          <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-bold)', marginBottom: 8 }}>입시 결과 비교 차트</div>
          <div style={{ position: 'relative', height: 220 }}>
            <canvas ref={radarRef} />
          </div>
          <div style={{ fontSize: 'var(--fs-label)', color: 'var(--c-muted)', textAlign: 'center', marginTop: 4 }}>
            ⚠️ 참고용 예시 데이터
          </div>
        </div>
      )}

      <div style={{ padding: '0 14px 14px' }}>
        <button
          onClick={() => go('vs')}
          style={{ width: '100%', padding: 14, background: 'var(--c-battle-win)', color: '#fff', border: 'none', borderRadius: 'var(--r-lg)', fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)' }}
        >
          ⚡ VS 배틀로 대결하기
        </button>
      </div>
    </div>
  );
}

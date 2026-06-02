const BADGE_STYLES = {
  '과학고': { bg: '#fef3c7', color: '#92400e' },
  '외고':   { bg: '#d1fae5', color: '#065f46' },
  '자사고': { bg: '#ede9fe', color: '#5b21b6' },
  '국제고': { bg: '#fee2e2', color: '#991b1b' },
  '일반고': { bg: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0' },
  '예술고': { bg: '#fce7f3', color: '#9d174d' },
  '체육고': { bg: '#ccfbf1', color: '#065f46' },
  '마이스터고': { bg: '#fef9c3', color: '#713f12' },
  '자공고': { bg: '#e0f2fe', color: '#0369a1' },
};

export default function Badge({ type }) {
  const s = BADGE_STYLES[type] || { bg: '#f1f5f9', color: '#64748b' };
  return (
    <span style={{
      fontSize: 'var(--fs-label)',
      padding: '2px 6px',
      borderRadius: 'var(--r-xs)',
      fontWeight: 'var(--fw-bold)',
      display: 'inline-block',
      backgroundColor: s.bg,
      color: s.color,
      border: s.border || 'none',
    }}>
      {type}
    </span>
  );
}

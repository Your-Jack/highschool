import { useApp } from '../context/AppContext';
import SchoolCard from '../components/SchoolCard';

export default function FavoritesScreen() {
  const { state, getSchool } = useApp();
  const schools = state.favs.map(id => getSchool(id)).filter(Boolean);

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
        <div style={{ flex: 1, fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)' }}>
          ♥ 찜한 학교
        </div>
        <div style={{ fontSize: 'var(--fs-sm)', opacity: 0.8 }}>{schools.length}개</div>
      </div>

      {schools.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--c-muted)' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>♡</div>
          <div style={{ fontWeight: 'var(--fw-bold)', marginBottom: 4 }}>찜한 학교가 없어요</div>
          <div style={{ fontSize: 'var(--fs-sm)' }}>학교 목록에서 ♡를 눌러 찜해보세요</div>
        </div>
      ) : (
        <>
          <div style={{ padding: '8px 14px 4px', fontSize: 'var(--fs-xs)', color: 'var(--c-muted)' }}>
            앱을 닫아도 찜 목록은 저장됩니다
          </div>
          {schools.map(s => <SchoolCard key={s.id} school={s} />)}
        </>
      )}
    </div>
  );
}

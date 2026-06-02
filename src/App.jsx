import { AppProvider, useApp } from './context/AppContext';
import BottomNav from './components/BottomNav';
import CompareBar from './components/CompareBar';
import Toast from './components/Toast';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import DetailScreen from './screens/DetailScreen';
import CompareScreen from './screens/CompareScreen';
import BattleScreen from './screens/BattleScreen';
import FavoritesScreen from './screens/FavoritesScreen';

function DbStatusBanner() {
  const { state } = useApp();
  const { dbStatus } = state;

  if (dbStatus === 'loading') return (
    <div style={{
      position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430, background: '#1e293b', color: '#94a3b8',
      fontSize: 11, textAlign: 'center', padding: '4px', zIndex: 9999,
    }}>
      ⏳ Supabase에서 데이터 불러오는 중...
    </div>
  );

  if (dbStatus === 'error') return (
    <div style={{
      position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430, background: '#fef2f2', color: '#b91c1c',
      fontSize: 11, textAlign: 'center', padding: '4px', zIndex: 9999,
    }}>
      ⚠️ DB 연결 실패 — 내장 데이터로 실행 중
    </div>
  );

  return null;
}

function Router() {
  const { state } = useApp();

  const screens = {
    home:    <HomeScreen />,
    search:  <SearchScreen />,
    detail:  <DetailScreen />,
    compare: <CompareScreen />,
    vs:      <BattleScreen />,
    fav:     <FavoritesScreen />,
  };

  return (
    <>
      <DbStatusBanner />
      {screens[state.screen] || <HomeScreen />}
      <CompareBar />
      <BottomNav />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}

import { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import { SCHOOLS, fetchSchoolsFromSupabase } from '../data/schools';

const AppContext = createContext(null);

const initialState = {
  // 학교 데이터 (Supabase 로드 전엔 내장 데이터 사용)
  schools:  SCHOOLS,
  dbStatus: isConfigured ? 'loading' : 'fallback', // 'loading' | 'ok' | 'error' | 'fallback'

  screen:   'home',
  detailId: null,
  cmpList:  [],
  favs:     JSON.parse(localStorage.getItem('hv_fav') || '[]'),
  search:   { query: '', region: '', type: '' },
  vsState:  { step: 1, items: [], schoolA: null, schoolB: null, searchA: '', searchB: '' },
  toast:    { msg: '', visible: false },
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_SCHOOLS':
      return { ...state, schools: action.schools, dbStatus: 'ok' };

    case 'SET_DB_ERROR':
      return { ...state, dbStatus: 'error' };

    case 'GO_SCREEN':
      return { ...state, screen: action.screen, detailId: action.detailId ?? state.detailId };

    case 'GO_DETAIL':
      return { ...state, screen: 'detail', detailId: action.id };

    case 'SET_SEARCH':
      return { ...state, search: { ...state.search, ...action.payload } };

    case 'TOGGLE_FAV': {
      const favs = state.favs.includes(action.id)
        ? state.favs.filter(x => x !== action.id)
        : [...state.favs, action.id];
      localStorage.setItem('hv_fav', JSON.stringify(favs));
      return { ...state, favs };
    }

    case 'TOGGLE_CMP': {
      const cmpList = state.cmpList.includes(action.id)
        ? state.cmpList.filter(x => x !== action.id)
        : state.cmpList.length < 3 ? [...state.cmpList, action.id] : state.cmpList;
      return { ...state, cmpList };
    }

    case 'REMOVE_CMP':
      return { ...state, cmpList: state.cmpList.filter(x => x !== action.id) };

    case 'SET_VS':
      return { ...state, vsState: { ...state.vsState, ...action.payload } };

    case 'RESET_VS':
      return { ...state, vsState: { step: 1, items: [], schoolA: null, schoolB: null, searchA: '', searchB: '' } };

    case 'SHOW_TOAST':
      return { ...state, toast: { msg: action.msg, visible: true } };

    case 'HIDE_TOAST':
      return { ...state, toast: { ...state.toast, visible: false } };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // 앱 시작 시 Supabase에서 학교 데이터 로드
  useEffect(() => {
    if (!isConfigured || !supabase) return;

    fetchSchoolsFromSupabase(supabase)
      .then(schools => dispatch({ type: 'SET_SCHOOLS', schools }))
      .catch(() => dispatch({ type: 'SET_DB_ERROR' }));
  }, []);

  const go = useCallback((screen, detailId) => {
    dispatch({ type: 'GO_SCREEN', screen, detailId });
    window.scrollTo(0, 0);
  }, []);

  const goDetail = useCallback((id) => {
    dispatch({ type: 'GO_DETAIL', id });
    window.scrollTo(0, 0);
  }, []);

  const showToast = useCallback((msg) => {
    dispatch({ type: 'SHOW_TOAST', msg });
    setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 2000);
  }, []);

  // id로 학교 찾기 (context를 통해 항상 최신 schools 사용)
  const getSchool = useCallback((id) => {
    return state.schools.find(s => s.id === id) || null;
  }, [state.schools]);

  return (
    <AppContext.Provider value={{ state, dispatch, go, goDetail, showToast, getSchool }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

export const BATTLE_ITEMS = [
  {
    id: 'sky',
    icon: '🎓',
    label: '입시 실적',
    desc: 'SKY + 상위10대학 합격률',
    fn: s => s.university ? s.university.sky + s.university.top10 : null,
    higherWins: true,
    unit: '점',
  },
  {
    id: 'med',
    icon: '🏥',
    label: '의대 진학',
    desc: '의과대학 합격률',
    fn: s => s.university?.medical ?? null,
    higherWins: true,
    unit: '%',
  },
  {
    id: 'ov',
    icon: '🌍',
    label: '해외 진학',
    desc: '해외대학 합격률',
    fn: s => s.university?.overseas ?? null,
    higherWins: true,
    unit: '%',
  },
  {
    id: 'sm',
    icon: '👥',
    label: '소수정예',
    desc: '학생 수가 적을수록 유리',
    fn: s => {
      if (!s.students) return null;
      return Object.values(s.students)
        .filter(Boolean)
        .reduce((a, g) => a + g.male + g.female, 0);
    },
    higherWins: false,
    unit: '명',
  },
  {
    id: 'pr',
    icon: '📚',
    label: '프로그램',
    desc: '특별 프로그램 개수',
    fn: s => s.programs?.length ?? null,
    higherWins: true,
    unit: '개',
  },
  {
    id: 'hi',
    icon: '🏛️',
    label: '전통/역사',
    desc: '설립 연도가 오래될수록 유리',
    fn: s => s.established ?? null,
    higherWins: false,
    unit: '년',
  },
];

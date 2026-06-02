const DD = {};

function d(n, sub, gr, s1m, s1f, s2m, s2f, s3m, s3f, sk, me, t10, ov, pr, ft) {
  DD[n] = {
    subway: sub,
    grades: gr,
    students: {
      grade1: { male: s1m, female: s1f },
      grade2: { male: s2m, female: s2f },
      grade3: s3m === null ? null : { male: s3m, female: s3f },
    },
    university: { sky: sk, medical: me, top10: t10, overseas: ov },
    programs: pr,
    features: ft,
  };
}

// ── 서울 특목고 ──────────────────────────────────────────────────────────
d('서울과학고등학교','혜화역(4호선)10분',2,75,45,72,42,null,null,62,18,85,8,['R&E 심화연구','수학·과학올림피아드','KAIST 연계','해외대학 진학'],'전국 모집 과학영재 교육기관');
d('한성과학고등학교','홍제역(3호선)15분',2,70,40,68,38,null,null,55,14,80,5,['수학·과학 심화','연구논문 발표','국제올림피아드'],'서울 과학영재 교육기관');
d('대원외국어고등학교','군자역(5·7호선)5분',3,210,190,205,185,200,180,38,6,65,12,['영·일·중·불·독·서어과','해외 교환학생','MUN','원어민 강사'],'전국 최상위 외고');
d('한영외국어고등학교','명일역(5호선)7분',3,180,200,175,195,170,190,32,5,58,10,['영·일·중·불·독어과','국제교류','외교관 특강'],'강동 명문 외고');
d('서울외국어고등학교','등촌역(9호선)10분',3,160,200,155,195,150,190,28,4,52,8,['영·일·중·러·불어과','AP 과목','토론대회'],'강서 외고');
d('명덕외국어고등학교','까치산역(5·2호선)10분',3,155,195,150,190,148,188,26,4,50,7,['영·일·중·불·독어과','원어민 수업'],'강서 외고');
d('이화외국어고등학교','동대입구역(3호선)10분',3,0,280,0,275,0,270,22,3,46,9,['영·일·중·불어과','글로벌 리더십','MUN'],'중구 여자 외고');
d('서울국제고등학교','경복궁역(3호선)버스20분',3,80,100,78,98,75,95,20,2,45,25,['IB 바칼로레아','해외대 입시','영어 수업','UN 모의'],'IB과정 해외진학 특화');
d('서울예술고등학교','혜화역(4호선)5분',3,100,150,95,145,90,140,0,0,10,5,['음악·미술·무용·연극영화과','예술 특기 교육','예술 전문 트랙'],'서울 공립 예술고');
d('선화예술고등학교','동대입구역(3호선)8분',3,80,100,75,95,70,90,0,0,8,5,['음악·미술·무용과','예술 심화 교육'],'종로구 사립 예술고');
d('한국체육고등학교','하계역(7호선)버스15분',3,130,120,128,118,125,115,0,0,5,2,['체육 특기 교육','스포츠 과학','엘리트 선수 육성'],'전국 모집 체육영재 교육기관');

// ── 서울 자사고 ──────────────────────────────────────────────────────────
d('경기고등학교','학여울역(3호선)20분',3,320,0,315,0,310,0,35,12,68,6,['심화 수학/과학','리더십 교육','동문 네트워크'],'120년 전통 명문 자사고');
d('휘문고등학교','대치역(분당선)8분',3,290,0,285,0,280,0,30,10,62,4,['수학·과학 특기자','스포츠','국제반'],'대치동 자사고');
d('중동고등학교','일원역(3호선)5분',3,270,0,265,0,260,0,28,9,58,4,['수학올림피아드','기숙사 운영','방과후 특강'],'강남 자사고');
d('세화고등학교','양재역(3호선·신분당선)15분',3,260,0,255,0,250,0,32,11,64,5,['의대 진학반','R&E 소논문','진로 캠프'],'서초구 자사고, 의대 강세');
d('현대고등학교','압구정역(3호선)10분',3,240,0,235,0,230,0,25,8,55,5,['국제반','스포츠 시설','방과후'],'압구정 자사고');
d('배재고등학교','충정로역(2·5호선)10분',3,280,0,275,0,270,0,22,7,52,4,['기독교 미션스쿨','수학·과학 심화','동문 네트워크'],'1885년 설립 전통 자사고');
d('하나고등학교','구파발역(3호선)버스10분',3,100,100,98,98,95,95,40,8,72,8,['전원 기숙사','소수정예','IB 교육','국제 교류'],'전국 모집 기숙형 자사고');
d('이화여자고등학교','이대역(2호선)5분',3,0,280,0,275,0,270,25,6,55,6,['이화여대 연계','여성 리더십','이중언어 교육'],'전통 여자 자사고');
d('한양대학교부속고등학교','한양대역(2호선)10분',3,260,0,255,0,250,0,24,8,53,4,['한양대 연계','이공계 특화','수학·과학 심화'],'한양대 부속 자사고');
d('신일고등학교','고려대역(6호선)15분',3,250,0,245,0,240,0,20,6,48,3,['수능 집중','방과후 특강','동아리'],'성북구 자사고');
d('양정고등학교','오목교역(5호선)12분',3,240,0,235,0,230,0,18,5,45,3,['전통 리더십','방과후 강의','진로상담'],'1905년 전통 자사고');
d('보성고등학교','성신여대입구역(4호선)10분',3,230,0,225,0,220,0,18,5,44,3,['불교재단','수능 집중','기숙사'],'불교재단 자사고');
d('동성고등학교','혜화역(4호선)5분',3,220,0,215,0,210,0,20,6,48,4,['가톨릭재단','인성 교육','해외 교류'],'가톨릭재단 자사고');
d('대성고등학교','미아역(4호선)15분',3,220,0,215,0,210,0,16,4,40,3,['수능 대비','방과후','기숙사'],'강북구 자사고');
d('중앙고등학교','안국역(3호선)10분',3,240,0,235,0,230,0,22,7,50,3,['리더십 교육','방과후','동문 네트워크'],'1918년 설립 종로구 전통 자사고');
d('숭문고등학교','대흥역(6호선)10분',3,220,0,215,0,210,0,18,5,44,3,['수능 집중','방과후 특강','진로상담'],'1906년 설립 마포구 자사고');
d('광양고등학교','대치역(분당선)10분',3,230,0,225,0,220,0,20,6,46,3,['수능 대비','방과후','진학 상담'],'강남구 자사고');
d('세화여자고등학교','양재역(3호선·신분당선)10분',3,0,240,0,235,0,230,28,9,58,4,['의대 진학반','R&E 소논문','여성 리더십'],'서초구 여자 자사고, 의대 강세');

// ── 서울 대표 일반고 ─────────────────────────────────────────────────────
d('압구정고등학교','압구정역(3호선)8분',3,185,175,182,172,178,168,15,3,32,3,['수능 집중반','방과후','진로상담'],'강남구 일반고');
d('서초고등학교','서초역(2호선)10분',3,180,170,177,167,174,164,13,3,30,3,['방과후 특강','진로 체험','수능 대비'],'서초구 일반고');
d('잠실고등학교','잠실역(2·8호선)10분',3,190,175,187,172,183,168,12,2,28,2,['수능 대비반','방과후','진학 상담'],'송파구 일반고');
d('목동고등학교','목동역(5호선)8분',3,195,185,191,181,187,177,12,3,28,2,['방과후 강의','수능 대비','진학 상담'],'목동 일반고');

// ── 경기 특목고 ──────────────────────────────────────────────────────────
d('경기과학고등학교','수원역(1호선)버스20분',2,65,55,63,53,null,null,58,15,82,7,['R&E 연구','수학·과학올림피아드','기숙사','KAIST 교류'],'경기도 최상위 과학영재 교육기관');
d('경기북과학고등학교','의정부역(1호선)버스15분',2,55,45,53,43,null,null,50,12,78,5,['기숙사','심화연구','국제과학올림피아드'],'경기 북부 과학고');
d('경기외국어고등학교','의왕역(경부선)25분',3,160,240,155,235,150,230,30,4,55,9,['7개 어학과','기숙사','해외교류'],'경기 공립 외고');
d('용인외국어고등학교','수지구청역(신분당선)20분',3,150,250,148,245,145,240,33,5,58,11,['6개 어학과','원어민 교사','국제반'],'수지 외고, 해외진학 강세');
d('안양외국어고등학교','평촌역(4호선)15분',3,0,320,0,315,0,310,25,3,50,8,['5개 어학과','여성 리더십'],'안양 여자 외고');
d('수원외국어고등학교','수원역(1호선)버스15분',3,150,230,147,225,144,220,24,3,48,7,['5개 어학과','원어민 교사'],'수원 외고');
d('성남외국어고등학교','성남역(분당선)버스10분',3,155,235,152,230,149,225,28,4,52,8,['5개 어학과','해외 자매교'],'성남 외고');
d('동탄국제고등학교','동탄역(SRT)버스15분',3,90,110,88,108,86,106,18,2,40,20,['IB 바칼로레아','해외대 입시','영어 수업'],'화성 국제고');
d('고양외국어고등학교','원당역(3호선)버스10분',3,145,195,142,190,138,185,27,4,50,8,['5개 어학과','원어민 교사','해외 교류'],'고양시 외고');
d('고양국제고등학교','화정역(3호선)버스15분',3,85,105,83,103,80,100,16,2,38,18,['IB 바칼로레아','해외대 입시','영어 집중'],'고양시 국제고');
d('부천외국어고등학교','부천역(1호선)버스15분',3,140,190,137,185,133,180,22,3,45,7,['4개 어학과','원어민 수업'],'부천 외고');
d('김포외국어고등학교','김포공항역(5·9호선)버스20분',3,130,180,127,175,124,170,20,3,42,6,['4개 어학과','국제교류'],'김포 외고');
d('과천외국어고등학교','과천역(4호선)15분',3,0,260,0,255,0,250,24,3,48,7,['5개 어학과','여성 리더십'],'과천 여자 외고');

// ── 경기 자사고 ──────────────────────────────────────────────────────────
d('한국외국어대학교부설고등학교','용인역(경강선)버스20분',3,160,155,157,152,154,149,35,10,65,7,['전원 기숙사','영어 집중','R&E 연구','국제반'],'용인 전원기숙 자사고');
d('안산동산고등학교','중앙역(4호선)버스15분',3,220,220,215,215,210,210,28,9,55,4,['전원 기숙사','진로 교육','수능 집중'],'안산 자사고');

// ── 경기 대표 일반고 ─────────────────────────────────────────────────────
d('수지고등학교','광교중앙역(신분당선)버스10분',3,195,185,191,181,187,177,8,2,20,2,['방과후 학교','수능 집중반'],'용인 수지구 일반고');
d('죽전고등학교','죽전역(분당선)10분',3,190,180,187,177,183,173,8,2,20,2,['방과후','수능 대비'],'용인 죽전 일반고');
d('분당중앙고등학교','야탑역(분당선)8분',3,180,160,175,158,170,155,12,3,28,3,['방과후 학교','수능 집중반'],'분당 야탑 일반고');
d('분당고등학교','서현역(분당선)10분',3,190,180,187,177,183,173,11,2,26,2,['방과후 학교','수능 집중'],'분당 서현 일반고');
d('판교고등학교','판교역(신분당선·경강선)15분',3,175,165,172,162,168,158,10,2,25,4,['IT·SW 교육','창업 동아리'],'판교 IT특화 일반고');
d('평촌고등학교','평촌역(4호선)10분',3,190,180,187,177,183,173,7,2,18,1,['방과후 학교','수능 집중반'],'안양 평촌 일반고');

const RAW_SCHOOLS = [
  // ── 서울 과학고 ──
  {id:1, name:'서울과학고등학교',   region:'서울', district:'종로구',    type:'과학고', gender:'남녀공학', established:1992, tuition:'국공립'},
  {id:2, name:'한성과학고등학교',   region:'서울', district:'서대문구',  type:'과학고', gender:'남녀공학', established:1992, tuition:'국공립'},
  // ── 서울 외고 ──
  {id:3, name:'대원외국어고등학교', region:'서울', district:'광진구',    type:'외고',   gender:'남녀공학', established:1984, tuition:'사립'},
  {id:4, name:'한영외국어고등학교', region:'서울', district:'강동구',    type:'외고',   gender:'남녀공학', established:1988, tuition:'사립'},
  {id:5, name:'서울외국어고등학교', region:'서울', district:'강서구',    type:'외고',   gender:'남녀공학', established:1990, tuition:'사립'},
  {id:6, name:'명덕외국어고등학교', region:'서울', district:'강서구',    type:'외고',   gender:'남녀공학', established:1988, tuition:'사립'},
  {id:7, name:'이화외국어고등학교', region:'서울', district:'중구',      type:'외고',   gender:'여학교',   established:1990, tuition:'사립'},
  // ── 서울 국제고 ──
  {id:8, name:'서울국제고등학교',   region:'서울', district:'종로구',    type:'국제고', gender:'남녀공학', established:2008, tuition:'국공립'},
  // ── 서울 예술고/체육고 ──
  {id:9, name:'서울예술고등학교',   region:'서울', district:'종로구',    type:'예술고', gender:'남녀공학', established:1953, tuition:'공립'},
  {id:10,name:'선화예술고등학교',   region:'서울', district:'종로구',    type:'예술고', gender:'남녀공학', established:1974, tuition:'사립'},
  {id:11,name:'한국체육고등학교',   region:'서울', district:'노원구',    type:'체육고', gender:'남녀공학', established:1977, tuition:'국공립'},
  // ── 서울 자사고 (전국단위) ──
  {id:12,name:'하나고등학교',       region:'서울', district:'은평구',    type:'자사고', gender:'남녀공학', established:2010, tuition:'사립'},
  // ── 서울 자사고 (광역단위) ──
  {id:13,name:'경기고등학교',       region:'서울', district:'강남구',    type:'자사고', gender:'남학교',   established:1900, tuition:'사립'},
  {id:14,name:'휘문고등학교',       region:'서울', district:'강남구',    type:'자사고', gender:'남학교',   established:1906, tuition:'사립'},
  {id:15,name:'중동고등학교',       region:'서울', district:'강남구',    type:'자사고', gender:'남학교',   established:1906, tuition:'사립'},
  {id:16,name:'현대고등학교',       region:'서울', district:'강남구',    type:'자사고', gender:'남학교',   established:1983, tuition:'사립'},
  {id:17,name:'광양고등학교',       region:'서울', district:'강남구',    type:'자사고', gender:'남학교',   established:1973, tuition:'사립'},
  {id:18,name:'세화고등학교',       region:'서울', district:'서초구',    type:'자사고', gender:'남학교',   established:1977, tuition:'사립'},
  {id:19,name:'세화여자고등학교',   region:'서울', district:'서초구',    type:'자사고', gender:'여학교',   established:1989, tuition:'사립'},
  {id:20,name:'이화여자고등학교',   region:'서울', district:'서대문구',  type:'자사고', gender:'여학교',   established:1886, tuition:'사립'},
  {id:21,name:'배재고등학교',       region:'서울', district:'서대문구',  type:'자사고', gender:'남학교',   established:1885, tuition:'사립'},
  {id:22,name:'숭문고등학교',       region:'서울', district:'마포구',    type:'자사고', gender:'남학교',   established:1906, tuition:'사립'},
  {id:23,name:'한양대학교부속고등학교',region:'서울',district:'성동구',  type:'자사고', gender:'남학교',   established:1956, tuition:'사립'},
  {id:24,name:'신일고등학교',       region:'서울', district:'성북구',    type:'자사고', gender:'남학교',   established:1961, tuition:'사립'},
  {id:25,name:'보성고등학교',       region:'서울', district:'성북구',    type:'자사고', gender:'남학교',   established:1906, tuition:'사립'},
  {id:26,name:'동성고등학교',       region:'서울', district:'종로구',    type:'자사고', gender:'남학교',   established:1906, tuition:'사립'},
  {id:27,name:'중앙고등학교',       region:'서울', district:'종로구',    type:'자사고', gender:'남학교',   established:1918, tuition:'사립'},
  {id:28,name:'대성고등학교',       region:'서울', district:'강북구',    type:'자사고', gender:'남학교',   established:1965, tuition:'사립'},
  {id:29,name:'양정고등학교',       region:'서울', district:'양천구',    type:'자사고', gender:'남학교',   established:1905, tuition:'사립'},
  // ── 서울 일반고 (강남구) ──
  {id:30,name:'압구정고등학교',     region:'서울', district:'강남구',    type:'일반고', gender:'남녀공학', established:1982, tuition:'공립'},
  {id:31,name:'개포고등학교',       region:'서울', district:'강남구',    type:'일반고', gender:'남녀공학', established:1983, tuition:'공립'},
  {id:32,name:'수서고등학교',       region:'서울', district:'강남구',    type:'일반고', gender:'남녀공학', established:1994, tuition:'공립'},
  {id:33,name:'도곡고등학교',       region:'서울', district:'강남구',    type:'일반고', gender:'남녀공학', established:1979, tuition:'공립'},
  {id:34,name:'단국대사범대학부속고등학교',region:'서울',district:'강남구',type:'일반고',gender:'남녀공학',established:1947, tuition:'사립'},
  {id:35,name:'진선여자고등학교',   region:'서울', district:'강남구',    type:'일반고', gender:'여학교',   established:1977, tuition:'사립'},
  // ── 서울 일반고 (강동구) ──
  {id:36,name:'고덕고등학교',       region:'서울', district:'강동구',    type:'일반고', gender:'남녀공학', established:1986, tuition:'공립'},
  {id:37,name:'강동고등학교',       region:'서울', district:'강동구',    type:'일반고', gender:'남녀공학', established:1977, tuition:'공립'},
  // ── 서울 일반고 (강북구) ──
  {id:38,name:'삼양고등학교',       region:'서울', district:'강북구',    type:'일반고', gender:'남녀공학', established:1967, tuition:'공립'},
  {id:39,name:'영훈고등학교',       region:'서울', district:'강북구',    type:'일반고', gender:'남녀공학', established:2002, tuition:'사립'},
  // ── 서울 일반고 (강서구) ──
  {id:40,name:'공항고등학교',       region:'서울', district:'강서구',    type:'일반고', gender:'남녀공학', established:1978, tuition:'공립'},
  {id:41,name:'강서고등학교',       region:'서울', district:'강서구',    type:'일반고', gender:'남녀공학', established:1983, tuition:'공립'},
  {id:42,name:'가양고등학교',       region:'서울', district:'강서구',    type:'일반고', gender:'남녀공학', established:1996, tuition:'공립'},
  // ── 서울 일반고 (관악구) ──
  {id:43,name:'조원고등학교',       region:'서울', district:'관악구',    type:'일반고', gender:'남녀공학', established:1991, tuition:'공립'},
  {id:44,name:'봉천고등학교',       region:'서울', district:'관악구',    type:'일반고', gender:'남녀공학', established:1992, tuition:'공립'},
  // ── 서울 일반고 (광진구) ──
  {id:45,name:'자양고등학교',       region:'서울', district:'광진구',    type:'일반고', gender:'남녀공학', established:1984, tuition:'공립'},
  {id:46,name:'광남고등학교',       region:'서울', district:'광진구',    type:'일반고', gender:'남녀공학', established:1993, tuition:'공립'},
  // ── 서울 일반고 (구로구) ──
  {id:47,name:'구로고등학교',       region:'서울', district:'구로구',    type:'일반고', gender:'남녀공학', established:1972, tuition:'공립'},
  {id:48,name:'신도림고등학교',     region:'서울', district:'구로구',    type:'일반고', gender:'남녀공학', established:1999, tuition:'공립'},
  // ── 서울 일반고 (금천구) ──
  {id:49,name:'시흥고등학교',       region:'서울', district:'금천구',    type:'일반고', gender:'남녀공학', established:1974, tuition:'공립'},
  {id:50,name:'금천고등학교',       region:'서울', district:'금천구',    type:'일반고', gender:'남녀공학', established:2003, tuition:'공립'},
  // ── 서울 일반고 (노원구) ──
  {id:51,name:'대진고등학교',       region:'서울', district:'노원구',    type:'일반고', gender:'남녀공학', established:1985, tuition:'사립'},
  {id:52,name:'상계고등학교',       region:'서울', district:'노원구',    type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  {id:53,name:'노원고등학교',       region:'서울', district:'노원구',    type:'일반고', gender:'남녀공학', established:1975, tuition:'공립'},
  // ── 서울 일반고 (도봉구) ──
  {id:54,name:'도봉고등학교',       region:'서울', district:'도봉구',    type:'일반고', gender:'남녀공학', established:1987, tuition:'공립'},
  {id:55,name:'창동고등학교',       region:'서울', district:'도봉구',    type:'일반고', gender:'남녀공학', established:1992, tuition:'공립'},
  // ── 서울 일반고 (동대문구) ──
  {id:56,name:'경동고등학교',       region:'서울', district:'동대문구',  type:'일반고', gender:'남녀공학', established:1907, tuition:'사립'},
  {id:57,name:'용문고등학교',       region:'서울', district:'동대문구',  type:'일반고', gender:'남녀공학', established:1952, tuition:'사립'},
  {id:58,name:'휘경여자고등학교',   region:'서울', district:'동대문구',  type:'일반고', gender:'여학교',   established:1975, tuition:'공립'},
  // ── 서울 일반고 (동작구) ──
  {id:59,name:'동작고등학교',       region:'서울', district:'동작구',    type:'일반고', gender:'남녀공학', established:1989, tuition:'공립'},
  {id:60,name:'성남고등학교',       region:'서울', district:'동작구',    type:'일반고', gender:'남녀공학', established:1982, tuition:'공립'},
  // ── 서울 일반고 (마포구) ──
  {id:61,name:'마포고등학교',       region:'서울', district:'마포구',    type:'일반고', gender:'남녀공학', established:1968, tuition:'공립'},
  {id:62,name:'서강고등학교',       region:'서울', district:'마포구',    type:'일반고', gender:'남녀공학', established:1968, tuition:'사립'},
  {id:63,name:'창일고등학교',       region:'서울', district:'마포구',    type:'일반고', gender:'남녀공학', established:1980, tuition:'공립'},
  // ── 서울 일반고 (서대문구) ──
  {id:64,name:'명지고등학교',       region:'서울', district:'서대문구',  type:'일반고', gender:'남녀공학', established:1971, tuition:'사립'},
  {id:65,name:'한성고등학교',       region:'서울', district:'서대문구',  type:'일반고', gender:'남녀공학', established:1920, tuition:'사립'},
  // ── 서울 일반고 (서초구) ──
  {id:66,name:'서초고등학교',       region:'서울', district:'서초구',    type:'일반고', gender:'남녀공학', established:1985, tuition:'공립'},
  {id:67,name:'반포고등학교',       region:'서울', district:'서초구',    type:'일반고', gender:'남녀공학', established:1979, tuition:'공립'},
  {id:68,name:'영동고등학교',       region:'서울', district:'서초구',    type:'일반고', gender:'남녀공학', established:1978, tuition:'공립'},
  {id:69,name:'양재고등학교',       region:'서울', district:'서초구',    type:'일반고', gender:'남녀공학', established:1991, tuition:'공립'},
  // ── 서울 일반고 (성동구) ──
  {id:70,name:'성동고등학교',       region:'서울', district:'성동구',    type:'일반고', gender:'남녀공학', established:1946, tuition:'공립'},
  {id:71,name:'금호고등학교',       region:'서울', district:'성동구',    type:'일반고', gender:'남녀공학', established:1977, tuition:'공립'},
  // ── 서울 일반고 (성북구) ──
  {id:72,name:'고려대학교사범대학부속고등학교',region:'서울',district:'성북구',type:'일반고',gender:'남녀공학',established:1946,tuition:'사립'},
  {id:73,name:'상문고등학교',       region:'서울', district:'성북구',    type:'일반고', gender:'남녀공학', established:1962, tuition:'사립'},
  // ── 서울 일반고 (송파구) ──
  {id:74,name:'잠실고등학교',       region:'서울', district:'송파구',    type:'일반고', gender:'남녀공학', established:1980, tuition:'공립'},
  {id:75,name:'오금고등학교',       region:'서울', district:'송파구',    type:'일반고', gender:'남녀공학', established:1981, tuition:'공립'},
  {id:76,name:'잠일고등학교',       region:'서울', district:'송파구',    type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  // ── 서울 일반고 (양천구) ──
  {id:77,name:'목동고등학교',       region:'서울', district:'양천구',    type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  {id:78,name:'신월고등학교',       region:'서울', district:'양천구',    type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  {id:79,name:'신서고등학교',       region:'서울', district:'양천구',    type:'일반고', gender:'남녀공학', established:1991, tuition:'공립'},
  {id:80,name:'금옥여자고등학교',   region:'서울', district:'양천구',    type:'일반고', gender:'여학교',   established:1980, tuition:'공립'},
  // ── 서울 일반고 (영등포구) ──
  {id:81,name:'여의도고등학교',     region:'서울', district:'영등포구',  type:'일반고', gender:'남녀공학', established:1979, tuition:'공립'},
  {id:82,name:'영등포고등학교',     region:'서울', district:'영등포구',  type:'일반고', gender:'남녀공학', established:1967, tuition:'공립'},
  {id:83,name:'여의도여자고등학교', region:'서울', district:'영등포구',  type:'일반고', gender:'여학교',   established:1984, tuition:'공립'},
  // ── 서울 일반고 (용산구) ──
  {id:84,name:'용산고등학교',       region:'서울', district:'용산구',    type:'일반고', gender:'남녀공학', established:1946, tuition:'공립'},
  // ── 서울 일반고 (은평구) ──
  {id:85,name:'진관고등학교',       region:'서울', district:'은평구',    type:'일반고', gender:'남녀공학', established:2009, tuition:'공립'},
  {id:86,name:'은평고등학교',       region:'서울', district:'은평구',    type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  // ── 서울 일반고 (종로구) ──
  {id:87,name:'경복고등학교',       region:'서울', district:'종로구',    type:'일반고', gender:'남녀공학', established:1910, tuition:'공립'},
  {id:88,name:'창덕여자고등학교',   region:'서울', district:'종로구',    type:'일반고', gender:'여학교',   established:1981, tuition:'공립'},
  {id:89,name:'덕수고등학교',       region:'서울', district:'종로구',    type:'일반고', gender:'남녀공학', established:1957, tuition:'공립'},
  // ── 서울 일반고 (중구) ──
  {id:90,name:'청구고등학교',       region:'서울', district:'중구',      type:'일반고', gender:'남녀공학', established:1946, tuition:'사립'},
  // ── 서울 일반고 (중랑구) ──
  {id:91,name:'신현고등학교',       region:'서울', district:'중랑구',    type:'일반고', gender:'남녀공학', established:1990, tuition:'공립'},
  {id:92,name:'중원고등학교',       region:'서울', district:'중랑구',    type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},

  // ── 경기 과학고 ──
  {id:93, name:'경기과학고등학교',   region:'경기', district:'수원시',          type:'과학고', gender:'남녀공학', established:1995, tuition:'국공립'},
  {id:94, name:'경기북과학고등학교', region:'경기', district:'의정부시',        type:'과학고', gender:'남녀공학', established:2009, tuition:'국공립'},
  // ── 경기 외고 ──
  {id:95, name:'경기외국어고등학교', region:'경기', district:'의왕시',          type:'외고',   gender:'남녀공학', established:1993, tuition:'국공립'},
  {id:96, name:'용인외국어고등학교', region:'경기', district:'용인시 수지구',   type:'외고',   gender:'남녀공학', established:1996, tuition:'사립'},
  {id:97, name:'안양외국어고등학교', region:'경기', district:'안양시',          type:'외고',   gender:'여학교',   established:1991, tuition:'사립'},
  {id:98, name:'수원외국어고등학교', region:'경기', district:'수원시',          type:'외고',   gender:'남녀공학', established:1993, tuition:'사립'},
  {id:99, name:'성남외국어고등학교', region:'경기', district:'성남시',          type:'외고',   gender:'남녀공학', established:1994, tuition:'사립'},
  {id:100,name:'고양외국어고등학교', region:'경기', district:'고양시 덕양구',   type:'외고',   gender:'남녀공학', established:1992, tuition:'사립'},
  {id:101,name:'부천외국어고등학교', region:'경기', district:'부천시',          type:'외고',   gender:'남녀공학', established:1995, tuition:'사립'},
  {id:102,name:'김포외국어고등학교', region:'경기', district:'김포시',          type:'외고',   gender:'남녀공학', established:1994, tuition:'사립'},
  {id:103,name:'과천외국어고등학교', region:'경기', district:'과천시',          type:'외고',   gender:'여학교',   established:1993, tuition:'사립'},
  // ── 경기 국제고 ──
  {id:104,name:'동탄국제고등학교',   region:'경기', district:'화성시',          type:'국제고', gender:'남녀공학', established:2014, tuition:'국공립'},
  {id:105,name:'고양국제고등학교',   region:'경기', district:'고양시 덕양구',   type:'국제고', gender:'남녀공학', established:2013, tuition:'공립'},
  // ── 경기 자사고 ──
  {id:106,name:'한국외국어대학교부설고등학교',region:'경기',district:'용인시 처인구',type:'자사고',gender:'남녀공학',established:1997,tuition:'사립'},
  {id:107,name:'안산동산고등학교',   region:'경기', district:'안산시 단원구',   type:'자사고', gender:'남녀공학', established:1987, tuition:'사립'},
  // ── 경기 일반고 (고양시) ──
  {id:108,name:'백석고등학교',       region:'경기', district:'고양시 일산동구', type:'일반고', gender:'남녀공학', established:1996, tuition:'공립'},
  {id:109,name:'화정고등학교',       region:'경기', district:'고양시 덕양구',   type:'일반고', gender:'남녀공학', established:1993, tuition:'공립'},
  {id:110,name:'마두고등학교',       region:'경기', district:'고양시 일산동구', type:'일반고', gender:'남녀공학', established:1997, tuition:'공립'},
  {id:111,name:'행신고등학교',       region:'경기', district:'고양시 덕양구',   type:'일반고', gender:'남녀공학', established:1998, tuition:'공립'},
  {id:112,name:'일산고등학교',       region:'경기', district:'고양시 일산서구', type:'일반고', gender:'남녀공학', established:1992, tuition:'공립'},
  // ── 경기 일반고 (성남시) ──
  {id:113,name:'성남고등학교',       region:'경기', district:'성남시 중원구',   type:'일반고', gender:'남녀공학', established:1966, tuition:'공립'},
  {id:114,name:'태원고등학교',       region:'경기', district:'성남시 분당구',   type:'일반고', gender:'남녀공학', established:1993, tuition:'공립'},
  {id:115,name:'야탑고등학교',       region:'경기', district:'성남시 분당구',   type:'일반고', gender:'남녀공학', established:1994, tuition:'공립'},
  {id:116,name:'이매고등학교',       region:'경기', district:'성남시 분당구',   type:'일반고', gender:'남녀공학', established:1996, tuition:'공립'},
  {id:117,name:'분당중앙고등학교',   region:'경기', district:'성남시 분당구',   type:'일반고', gender:'남녀공학', established:1997, tuition:'공립'},
  {id:118,name:'분당고등학교',       region:'경기', district:'성남시 분당구',   type:'일반고', gender:'남녀공학', established:1993, tuition:'공립'},
  {id:119,name:'판교고등학교',       region:'경기', district:'성남시 분당구',   type:'일반고', gender:'남녀공학', established:2009, tuition:'공립'},
  // ── 경기 일반고 (수원시) ──
  {id:120,name:'수원고등학교',       region:'경기', district:'수원시 팔달구',   type:'일반고', gender:'남녀공학', established:1912, tuition:'공립'},
  {id:121,name:'효원고등학교',       region:'경기', district:'수원시 팔달구',   type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  {id:122,name:'화홍고등학교',       region:'경기', district:'수원시 장안구',   type:'일반고', gender:'남녀공학', established:1990, tuition:'공립'},
  {id:123,name:'권선고등학교',       region:'경기', district:'수원시 권선구',   type:'일반고', gender:'남녀공학', established:1985, tuition:'공립'},
  // ── 경기 일반고 (용인시) ──
  {id:124,name:'수지고등학교',       region:'경기', district:'용인시 수지구',   type:'일반고', gender:'남녀공학', established:1995, tuition:'공립'},
  {id:125,name:'죽전고등학교',       region:'경기', district:'용인시 수지구',   type:'일반고', gender:'남녀공학', established:1999, tuition:'공립'},
  {id:126,name:'흥덕고등학교',       region:'경기', district:'용인시 기흥구',   type:'일반고', gender:'남녀공학', established:2002, tuition:'공립'},
  {id:127,name:'보정고등학교',       region:'경기', district:'용인시 기흥구',   type:'일반고', gender:'남녀공학', established:2005, tuition:'공립'},
  {id:128,name:'신갈고등학교',       region:'경기', district:'용인시 기흥구',   type:'일반고', gender:'남녀공학', established:1974, tuition:'공립'},
  {id:129,name:'상현고등학교',       region:'경기', district:'용인시 수지구',   type:'일반고', gender:'남녀공학', established:1997, tuition:'공립'},
  // ── 경기 일반고 (안양시) ──
  {id:130,name:'평촌고등학교',       region:'경기', district:'안양시 동안구',   type:'일반고', gender:'남녀공학', established:1992, tuition:'공립'},
  {id:131,name:'안양고등학교',       region:'경기', district:'안양시 만안구',   type:'일반고', gender:'남녀공학', established:1955, tuition:'공립'},
  {id:132,name:'귀인고등학교',       region:'경기', district:'안양시 동안구',   type:'일반고', gender:'남녀공학', established:2000, tuition:'공립'},
  // ── 경기 일반고 (부천시) ──
  {id:133,name:'부천고등학교',       region:'경기', district:'부천시',          type:'일반고', gender:'남녀공학', established:1953, tuition:'공립'},
  {id:134,name:'부흥고등학교',       region:'경기', district:'부천시',          type:'일반고', gender:'남녀공학', established:1979, tuition:'공립'},
  {id:135,name:'중흥고등학교',       region:'경기', district:'부천시',          type:'일반고', gender:'남녀공학', established:1990, tuition:'공립'},
  // ── 경기 일반고 (안산시) ──
  {id:136,name:'안산고등학교',       region:'경기', district:'안산시',          type:'일반고', gender:'남녀공학', established:1986, tuition:'공립'},
  {id:137,name:'원곡고등학교',       region:'경기', district:'안산시 단원구',   type:'일반고', gender:'남녀공학', established:1994, tuition:'공립'},
  // ── 경기 일반고 (화성시) ──
  {id:138,name:'동탄고등학교',       region:'경기', district:'화성시',          type:'일반고', gender:'남녀공학', established:2009, tuition:'공립'},
  {id:139,name:'봉담고등학교',       region:'경기', district:'화성시',          type:'일반고', gender:'남녀공학', established:1983, tuition:'공립'},
  // ── 경기 일반고 (남양주시) ──
  {id:140,name:'남양주고등학교',     region:'경기', district:'남양주시',        type:'일반고', gender:'남녀공학', established:1978, tuition:'공립'},
  {id:141,name:'와부고등학교',       region:'경기', district:'남양주시',        type:'일반고', gender:'남녀공학', established:1985, tuition:'공립'},
  // ── 경기 일반고 (의정부시) ──
  {id:142,name:'의정부고등학교',     region:'경기', district:'의정부시',        type:'일반고', gender:'남녀공학', established:1952, tuition:'공립'},
  {id:143,name:'호원고등학교',       region:'경기', district:'의정부시',        type:'일반고', gender:'남녀공학', established:1993, tuition:'공립'},
  // ── 경기 일반고 (시흥시) ──
  {id:144,name:'시흥고등학교',       region:'경기', district:'시흥시',          type:'일반고', gender:'남녀공학', established:1985, tuition:'공립'},
  {id:145,name:'배곧고등학교',       region:'경기', district:'시흥시',          type:'일반고', gender:'남녀공학', established:2015, tuition:'공립'},
  // ── 경기 일반고 (김포시) ──
  {id:146,name:'김포고등학교',       region:'경기', district:'김포시',          type:'일반고', gender:'남녀공학', established:1960, tuition:'공립'},
  {id:147,name:'양곡고등학교',       region:'경기', district:'김포시',          type:'일반고', gender:'남녀공학', established:1977, tuition:'공립'},
  // ── 경기 일반고 (광명시) ──
  {id:148,name:'광명고등학교',       region:'경기', district:'광명시',          type:'일반고', gender:'남녀공학', established:1980, tuition:'공립'},
  {id:149,name:'소하고등학교',       region:'경기', district:'광명시',          type:'일반고', gender:'남녀공학', established:2000, tuition:'공립'},
  // ── 경기 일반고 (평택시) ──
  {id:150,name:'평택고등학교',       region:'경기', district:'평택시',          type:'일반고', gender:'남녀공학', established:1955, tuition:'공립'},
  {id:151,name:'한광고등학교',       region:'경기', district:'평택시',          type:'일반고', gender:'남녀공학', established:1982, tuition:'사립'},
  // ── 경기 일반고 (파주시) ──
  {id:152,name:'파주고등학교',       region:'경기', district:'파주시',          type:'일반고', gender:'남녀공학', established:1957, tuition:'공립'},
  {id:153,name:'운정고등학교',       region:'경기', district:'파주시',          type:'일반고', gender:'남녀공학', established:2007, tuition:'공립'},
  // ── 경기 일반고 (기타 시/군) ──
  {id:154,name:'구리고등학교',       region:'경기', district:'구리시',          type:'일반고', gender:'남녀공학', established:1977, tuition:'공립'},
  {id:155,name:'하남고등학교',       region:'경기', district:'하남시',          type:'일반고', gender:'남녀공학', established:1983, tuition:'공립'},
  {id:156,name:'미사고등학교',       region:'경기', district:'하남시',          type:'일반고', gender:'남녀공학', established:2014, tuition:'공립'},
  {id:157,name:'경안고등학교',       region:'경기', district:'광주시',          type:'일반고', gender:'남녀공학', established:1990, tuition:'공립'},
  {id:158,name:'이천고등학교',       region:'경기', district:'이천시',          type:'일반고', gender:'남녀공학', established:1962, tuition:'공립'},
  {id:159,name:'오산고등학교',       region:'경기', district:'오산시',          type:'일반고', gender:'남녀공학', established:1989, tuition:'공립'},
  {id:160,name:'수리고등학교',       region:'경기', district:'군포시',          type:'일반고', gender:'남녀공학', established:1993, tuition:'공립'},
  {id:161,name:'산본고등학교',       region:'경기', district:'군포시',          type:'일반고', established:1991, tuition:'공립', gender:'남녀공학'},
  {id:162,name:'양주고등학교',       region:'경기', district:'양주시',          type:'일반고', gender:'남녀공학', established:1975, tuition:'공립'},
  {id:163,name:'포천고등학교',       region:'경기', district:'포천시',          type:'일반고', gender:'남녀공학', established:1971, tuition:'공립'},
  {id:164,name:'여주고등학교',       region:'경기', district:'여주시',          type:'일반고', gender:'남녀공학', established:1956, tuition:'공립'},
  {id:165,name:'과천고등학교',       region:'경기', district:'과천시',          type:'일반고', gender:'남녀공학', established:1988, tuition:'공립'},
  {id:166,name:'안성고등학교',       region:'경기', district:'안성시',          type:'일반고', gender:'남녀공학', established:1946, tuition:'공립'},
  {id:167,name:'가평고등학교',       region:'경기', district:'가평군',          type:'일반고', gender:'남녀공학', established:1955, tuition:'공립'},
  {id:168,name:'양평고등학교',       region:'경기', district:'양평군',          type:'일반고', gender:'남녀공학', established:1977, tuition:'공립'},
  {id:169,name:'연천고등학교',       region:'경기', district:'연천군',          type:'일반고', gender:'남녀공학', established:1967, tuition:'공립'},
  {id:170,name:'의왕고등학교',       region:'경기', district:'의왕시',          type:'일반고', gender:'남녀공학', established:1990, tuition:'공립'},
];

export const SCHOOLS = RAW_SCHOOLS.map(s => ({
  ...s,
  ...(DD[s.name] || { subway: '', grades: 3, students: null, university: null, programs: [], features: '' }),
}));

export function getSchool(id) {
  return SCHOOLS.find(s => s.id === id) || null;
}

export function getTotalStudents(school) {
  if (!school.students) return null;
  return Object.values(school.students)
    .filter(Boolean)
    .reduce((acc, g) => acc + g.male + g.female, 0);
}

// Supabase DB 행 → 앱 객체 변환
export function mapDbRow(row) {
  const hasStudents = row.grade1_male !== null && row.grade1_male !== undefined;
  const hasUniv = row.sky !== null && row.sky !== undefined;
  return {
    id:          row.id,
    name:        row.name,
    region:      row.region,
    district:    row.district,
    type:        row.type,
    gender:      row.gender,
    established: row.established,
    tuition:     row.tuition,
    subway:      row.subway || '',
    grades:      row.grades || 3,
    features:    row.features || '',
    programs:    row.programs || [],
    university: hasUniv ? {
      sky:      row.sky,
      medical:  row.medical,
      top10:    row.top10,
      overseas: row.overseas,
    } : null,
    students: hasStudents ? {
      grade1: { male: row.grade1_male,  female: row.grade1_female },
      grade2: { male: row.grade2_male,  female: row.grade2_female },
      grade3: row.grade3_male !== null && row.grade3_male !== undefined
        ? { male: row.grade3_male, female: row.grade3_female }
        : null,
    } : null,
  };
}

export async function fetchSchoolsFromSupabase(supabaseClient) {
  const { data, error } = await supabaseClient
    .from('schools')
    .select('*')
    .order('id');
  if (error) throw error;
  return data.map(mapDbRow);
}

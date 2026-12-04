export interface GameRecord {
  name: string;
  hours: number;
  timeText: string;
  cat: 'pc' | 'mobile';
  note: string;
}

export interface FeaturedGameImpression {
  title: string;
  genre: string;
  playtime: string;
  quote: string;
  progress: string;
}

export const TOP_PLAYED_BARS = [
  { name: '철권 7', hours: '786.7h', pct: 100 },
  { name: '이터널 리턴', hours: '604.5h', pct: 77 },
  { name: '몬헌 월드', hours: '282.9h', pct: 36 },
  { name: '타르코프', hours: '254.3h', pct: 32 },
  { name: '엘든링', hours: '95.2h', pct: 12 }
] as const;

export const FEATURED_IMPRESSIONS: FeaturedGameImpression[] = [
  {
    title: '몬스터헌터 월드',
    genre: 'PC/콘솔 · 헌팅 액션 RPG',
    playtime: '282.9시간',
    quote: '아날로그 장치·식생 연출과 포효의 현장감',
    progress: '마스터 랭크 54 · 모든 식재료 해금'
  },
  {
    title: 'ESCAPE FROM TARKOV',
    genre: 'PC · FPS 루트 슈터',
    playtime: '254.3시간',
    quote: '스캐브 폐지·PMC 퀘스트 파산 반복 루프',
    progress: '게임 모드: PVE · 계정 레벨 41'
  },
  {
    title: '엘든링',
    genre: 'PC/콘솔 · 소울라이크 RPG',
    playtime: '95.2시간',
    quote: '높은 보스 난이도를 돌파하게 만드는 서사',
    progress: '캐릭터 레벨 150 · DLC 포함 2회차 진행 완료'
  },
  {
    title: '몬스터헌터 라이즈',
    genre: 'PC/콘솔 · 헌팅 액션 RPG',
    playtime: '51.8시간',
    quote: '닌텐도풍 그래픽과 탄탄한 전투 시스템',
    progress: '총 플레이 타임 51.8시간 기록'
  },
  {
    title: '발헤임',
    genre: 'PC · 오픈월드 생존',
    playtime: '59.6시간',
    quote: '인디 생존 장르 정점의 시스템 깊이감',
    progress: 'Charred Fortress 클리어 · Gem 적용 무기 보유'
  }
];

export const LINKED_GAME_REPORTS = [
  {
    code: 'ASSIGNMENT 09',
    title: '도깨비의세계 & 카제나 실플레이 분석 일지',
    desc: '10/29 신작 차트인 · Tech · QA · BM 관점 분석',
    route: '/assignments/assignment-09'
  },
  {
    code: 'ASSIGNMENT 02A',
    title: '모바일인덱스 TOP50 · 1~50일차 분석 기록',
    desc: '1~50위 타이틀 직접 체험 · 루프 · UX 비교 분석',
    route: '/assignments/assignment-02a'
  },
  {
    code: 'ASSIGNMENT 07',
    title: '소드 x 스태프 순위 상승 및 핵심 재미 분석',
    desc: '출시 · 콜라보 지표 대조 및 30분 초반 체험 기록',
    route: '/assignments/assignment-07'
  }
] as const;

export const ALL_PLAYED_GAMES: GameRecord[] = [
  { name: '철권 7', hours: 786.7, timeText: '786.7시간', cat: 'pc', note: '최고 계급: 19단 / OVERLOAD' },
  { name: '이터널 리턴', hours: 604.5, timeText: '604.5시간', cat: 'pc', note: '최고 티어: 플레티넘4' },
  { name: '몬스터헌터 월드', hours: 282.9, timeText: '282.9시간', cat: 'pc', note: '마스터 랭크 54 / 모든 식재료 해금' },
  { name: '킹스레이드', hours: 260, timeText: '260시간', cat: 'mobile', note: '장기 플레이' },
  { name: 'ESCAPE FROM TARKOV', hours: 254.3, timeText: '254.3시간', cat: 'pc', note: 'PVE / 계정 레벨 41레벨' },
  { name: '배틀그라운드', hours: 239.1, timeText: '239.1시간', cat: 'pc', note: 'PC 슈터' },
  { name: '듀엣 나이트 어비스', hours: 213, timeText: '213시간', cat: 'mobile', note: '세이렌의 날개 * 고무 * 결단 4강 보유' },
  { name: '아르카나 택틱스', hours: 170.5, timeText: '170시간 28분', cat: 'mobile', note: '전략 디펜스' },
  { name: 'GUILTY GEAR : STRIVE', hours: 148.5, timeText: '148.5시간', cat: 'pc', note: '램리썰 발렌타인 / 8층' },
  { name: '그랜드 체이스 모바일', hours: 104.9, timeText: '104시간 58분', cat: 'mobile', note: '모바일 RPG' },
  { name: '스컬: 더 히어로 슬레이어', hours: 102.8, timeText: '102.8시간', cat: 'pc', note: '2D 로그라이크 액션' },
  { name: '톰 클랜시의 더 디비전2', hours: 98.1, timeText: '98.1시간', cat: 'pc', note: '루트 슈터' },
  { name: '엘든링', hours: 95.2, timeText: '95.2시간', cat: 'pc', note: '캐릭터 레벨 150 / DLC 포함 2회차 진행 완료' },
  { name: '아이작의 구속', hours: 66.9, timeText: '66.9시간', cat: 'pc', note: '로그라이크' },
  { name: '테라리아', hours: 63.2, timeText: '63.2시간', cat: 'pc', note: '샌드박스 액션' },
  { name: '발헤임', hours: 59.6, timeText: '59.6시간', cat: 'pc', note: 'Charred Fortress 클리어 / Gem 적용 무기 보유' },
  { name: '마비노기 모바일', hours: 56.8, timeText: '56시간 52분', cat: 'mobile', note: '생활 · MMORPG' },
  { name: '몬스터헌터 라이즈', hours: 51.8, timeText: '51.8시간', cat: 'pc', note: '헌팅 액션 RPG' },
  { name: '발더스 게이트', hours: 36, timeText: '36시간', cat: 'pc', note: 'CRPG' },
  { name: '스타듀벨리', hours: 34.7, timeText: '34.7시간', cat: 'pc', note: '농장 시뮬레이션' },
  { name: '개리모드', hours: 25.4, timeText: '25.4시간', cat: 'pc', note: '샌드박스' },
  { name: '리썰 컴퍼니', hours: 21.1, timeText: '21.1시간', cat: 'pc', note: '협동 공포' },
  { name: 'Slay the Spire', hours: 20.7, timeText: '20.7시간', cat: 'pc', note: '덱빌딩 로그라이크' },
  { name: 'WarFrame', hours: 20.6, timeText: '20.6시간', cat: 'pc', note: '온라인 액션' },
  { name: '구스구스덕', hours: 15.1, timeText: '15.1시간', cat: 'pc', note: '소셜 추리' },
  { name: '섬란 카구라: 에스티벌 버서스', hours: 12.2, timeText: '12.2시간', cat: 'pc', note: '액션' },
  { name: '텀오일', hours: 3.7, timeText: '3.7시간', cat: 'pc', note: '경영 시뮬레이션' },
  { name: 'RV THERE YET', hours: 3.6, timeText: '3.6시간', cat: 'pc', note: '협동 드라이빙' },
  { name: '메이플스토리', hours: 0, timeText: '진행도 기록', cat: 'pc', note: '팔라딘 282레벨 / 유니온 그랜드 마스터 III Lv.9039' },
  { name: '로스트아크', hours: 0, timeText: '진행도 기록', cat: 'pc', note: '1641.66 / 모코코 1101개, 섬의 마음 72개, 미술품 53개, 이그네아의 징표 10개, 모험물 38개, 세계수의 잎 59개' },
  { name: '마인크래프트', hours: 0, timeText: '미기록', cat: 'pc', note: '샌드박스' },
  { name: '원신', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '계정 레벨 59 / 월드 레벨 9 / 나타 이하 지역별 수집도 최대 100%~최소 85%' },
  { name: '블루 아카이브', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '계정 레벨 90' },
  { name: '페르소나 5 더 팬텀 X', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '계정 레벨 80 / S-Lv 32 / 마음의 바다 시련 7단계' },
  { name: '트릭컬: REVIVE', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '교주 레벨 114 / 스쿼드 전투력 8,780,689' },
  { name: '림버스 컴퍼니', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '계정 레벨 100 / 7시즌 패스 레벨 623' },
  { name: '몬길: STAR DIVE', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '모험 레벨 50 / 야옹이 레벨 27 / 아몬 13단계 클리어' },
  { name: '소녀전선 2: 망명', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '지휘관 레벨 60 / 잔여 잉여파편 5,624' },
  { name: '이환', hours: 0, timeText: '진행도 기록', cat: 'mobile', note: '헌터 레벨 36 / 도시 레벨 24' }
];

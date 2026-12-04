export type CareerCategoryId =
  | 'project'
  | 'competition'
  | 'education'
  | 'career'
  | 'exploration'
  | 'life';

export interface CareerImage {
  src: string;
  alt: string;
  caption: string;
  extraImages?: { src: string; alt: string }[];
  pdf?: string;
}

export interface CareerGroup {
  id: string;
  name: string;
  fullName?: string;
  aliases?: string;
  category: CareerCategoryId;
  note: string;
  context?: string;
  route?: string;
  linkLabel?: string;
  images: CareerImage[];
}

export interface CareerEvent {
  id: string;
  group: string;
  date: string;
  title: string;
  kind: string;
  status: 'recorded' | 'connection' | 'planned';
  approximate?: boolean;
  note?: string;
  detail: string;
  durationMinutes?: number;
  route?: string;
  linkLabel?: string;
  images: CareerImage[];
}

export const CAREER_CATEGORIES: { id: CareerCategoryId; label: string; color: string }[] = [
  { id: 'project', label: '프로젝트', color: '#9fc7b8' },
  { id: 'competition', label: '경진·수상', color: '#d8a556' },
  { id: 'education', label: '진로·교육', color: '#79b897' },
  { id: 'career', label: '지원·박람회', color: '#6ba8c9' },
  { id: 'exploration', label: '직무 탐색', color: '#58b3a6' },
  { id: 'life', label: '생활 역량', color: '#9ca39b' }
];

function normalizePath(src: string): string {
  if (src.startsWith('100_Projects/')) {
    return './assets/career/2026-11-15_game-insight-night_connection.png';
  }
  return src.startsWith('./') ? src : `./${src}`;
}

function normImages(
  list?: { src: string; alt: string; caption: string; extraImages?: { src: string; alt: string }[]; pdf?: string }[],
  single?: { image?: string; imageAlt?: string; imageCaption?: string; pdf?: string }
): CareerImage[] {
  if (list && list.length > 0) {
    return list.map((img) => ({
      ...img,
      src: normalizePath(img.src),
      pdf: img.pdf ? normalizePath(img.pdf) : undefined,
      extraImages: img.extraImages?.map((ex) => ({ ...ex, src: normalizePath(ex.src) }))
    }));
  }
  if (single?.image) {
    return [
      {
        src: normalizePath(single.image),
        alt: single.imageAlt ?? '',
        caption: single.imageCaption ?? '',
        pdf: single.pdf ? normalizePath(single.pdf) : undefined
      }
    ];
  }
  return [];
}

export const CAREER_GROUPS: CareerGroup[] = [
  {
    id: 'capstone',
    name: 'Bid & Defence',
    category: 'project',
    note: '팀장 · 클라이언트·서버 개발',
    context: '6월 구상 → 8월 팀 선정·개발 착수 → 10월 우수작품 선정 → 12월 완성',
    route: '/projects/project-04-capstone',
    linkLabel: '프로젝트 보기',
    images: normImages(undefined, {
      image: 'assets/career/capstone-prototype.png',
      imageAlt: 'Bid & Defence 웹 프로토타입 화면',
      imageCaption: '웹 프로토타입과 기획 문서를 통해 팀원을 모집하고 개발에 착수한 증빙 화면'
    })
  },
  {
    id: 'nexon',
    name: '넥토리얼 전형',
    category: 'career',
    note: '지원서 제출 · AI 면접 · 전형 종료(불합격)',
    images: normImages([
      { src: 'assets/career/nexon-apply.png', alt: '넥토리얼 게임 프로그래머 지원 관리 화면', caption: '1. 마이페이지 지원 내역 (2026.09.04 작성)' },
      { src: 'assets/career/nexon-ai-interview.jpg', alt: '넥토리얼 AI 면접 응시 안내 메일', caption: '2. AI 면접 응시 안내 (2026.09.12)' },
      { src: 'assets/career/nexon-result.png', alt: '넥토리얼 지원결과 안내 메일', caption: '3. 최종 지원결과 안내 (불합격 · 전형 종료)' }
    ])
  },
  {
    id: 'mock',
    name: '모의 입사 경진대회',
    category: 'competition',
    note: '서류 · 면접 · 장려상 · 이수 완료',
    images: normImages([
      { src: 'assets/career/mock-doc-pass.png', alt: '2026 모의입사 경진대회 서류전형 합격 안내 메일', caption: '1. 서류전형 합격 및 면접심사 안내 (2026.09.30)' },
      { src: 'assets/career/mock-certificate.png', alt: '2026학년도 모의입사 경진대회 이수증', caption: '2. 교내 모의입사 경진대회 이수증 (면접 참여 포함 전체 이수 · 08.31 ~ 10.13)' },
      { src: 'assets/career/mock-result.png', alt: '2026 모의입사 경진대회 장려상 결과 발표 메일', caption: '3. 최종 결과 발표 · 장려상 선정 및 면접 피드백 (2026.10.13)' }
    ])
  },
  {
    id: 'portfolio',
    name: '포트폴리오 경진대회',
    category: 'competition',
    note: '참가 신청 · 프로그램 이수 완료',
    images: normImages(undefined, {
      image: 'assets/career/portfolio-certificate.png',
      imageAlt: '2026학년도 포트폴리오 경진대회 이수증',
      imageCaption: '교내 포트폴리오 경진대회 이수증 (2026.08.31 ~ 10.13)'
    })
  },
  {
    id: 'career-guide',
    name: '나의 진로 사용 설명서',
    category: 'education',
    note: '진로 프로그램 참여 · TCI 검사',
    images: normImages(undefined, {
      image: 'assets/career/career-guide-tci.png',
      imageAlt: '나의 진로 사용설명서 진로캠페인 TCI 심리검사 결과지 전달 메일',
      imageCaption: '학생상담센터 진로캠페인 참여 및 TCI 심리검사 결과지 수령'
    })
  },
  {
    id: 'interview-class',
    name: '실전 면접 대응 특강',
    category: 'education',
    note: '면접 대응 특강 청강',
    images: normImages(undefined, {
      image: 'assets/career/interview-class.jpg',
      imageAlt: '2026 실전 면접 대응 특강 현장 사진',
      imageCaption: '기본부터 실전까지 2026 실전 면접 대응 특강 현장 (2026.09.28)'
    })
  },
  {
    id: 'job-fair',
    name: '성남 청년인재 취업박람회',
    fullName: '2026 성남 IT기술기반 청년인재 취업박람회',
    category: 'career',
    note: 'IT기술기반 취업박람회 참여',
    images: normImages(undefined, {
      image: 'assets/career/job-fair-badge.jpg',
      imageAlt: '2026 성남 IT기술기반 청년인재 취업박람회 참가자 명찰',
      imageCaption: '2026 성남 IT기술기반 청년인재 취업박람회 참가 명찰 (2026.09.30)'
    })
  },
  {
    id: 'comento',
    name: 'Comento 직무부트캠프',
    aliases: '코멘토',
    category: 'education',
    note: '합격 · 1~4차 과제 · 강의 · 수료 완료',
    context: '데이터 엔지니어의 모든 실무 유형과 취업전략 (11.01 ~ 11.29)',
    images: normImages([
      { src: 'assets/career/comento-pass.png', alt: '코멘토 직무부트캠프 참여 확정 메일', caption: '1. 캠프 참여 확정 안내 (2026.10.28)' },
      { src: 'assets/career/comento-lecture1.png', alt: '코멘토 1주차 현직자 직무 에센스 강의 및 Q&A', caption: '2. 1차 강의 참여 · 1주차 직무 에센스 및 Q&A (2026.11.01)' },
      {
        src: 'assets/career/comento-task1-submit.png',
        alt: '코멘토 1차 과제 제출 화면',
        caption: '3. 1차 과제 수행 · 실습 환경 구축 및 SQL 기초 실습 (2026.11.05 제출)',
        extraImages: [{ src: 'assets/career/comento-task1-report.png', alt: '1차 업무 보고서 첫 페이지' }],
        pdf: 'assets/career/comento-task1-report.pdf'
      },
      {
        src: 'assets/career/comento-task2-submit.png',
        alt: '코멘토 2차 과제 제출 화면',
        caption: '4. 2차 과제 수행 · 데이터 덤핑 및 ERD/리버스 ERD 실습 (2026.11.13 제출)',
        extraImages: [{ src: 'assets/career/comento-task2-erd.jpg', alt: 'DBeaver ERD 실습 화면' }]
      },
      { src: 'assets/career/comento-lecture2.png', alt: '코멘토 3주차 과제 발표 및 리드멘토 피드백', caption: '5. 2차 강의 참여 · 3주차 과제 발표 및 멘토 피드백 (2026.11.15)' },
      {
        src: 'assets/career/comento-task3-submit.png',
        alt: '코멘토 3차 과제 제출 화면',
        caption: '6. 3차 과제 수행 · MySQL 데이터 보안 및 인덱스 성능 개선 (2026.11.20 제출)',
        extraImages: [{ src: 'assets/career/comento-task3-report.png', alt: '3차 업무 보고서 첫 페이지' }],
        pdf: 'assets/career/comento-task3-report.pdf'
      },
      {
        src: 'assets/career/comento-task4-submit.png',
        alt: '코멘토 4차 과제 제출 화면',
        caption: '7. 4차 과제 수행 · 인구통계 데이터 적재 및 SQL 통계 분석 (2026.11.26 제출)',
        extraImages: [{ src: 'assets/career/comento-task4-report.png', alt: '4차 업무 보고서 첫 페이지' }],
        pdf: 'assets/career/comento-task4-report.pdf'
      },
      { src: 'assets/career/comento-lecture3.jpg', alt: '코멘토 5주차 최종 라이브 세션 참여 화면', caption: '8. 3차 강의 참여 · 5주차 최종 세션 (2026.11.29)' },
      { src: 'assets/career/comento-certificate.png', alt: '코멘토 데이터베이스(DB) 직무부트캠프 수료증', caption: '9. 코멘토 직무부트캠프 최종 수료증 (2026.11.29)' }
    ])
  },
  {
    id: 'game-night',
    name: '게임 취업 밤',
    aliases: 'Game Insight Night',
    category: 'exploration',
    note: '덕코프 팀 소다 인터뷰 · 퀘스트 특강',
    context: '인터뷰 접속 및 게임별 퀘스트 특강 참여',
    images: normImages(undefined, {
      image: '100_Projects/2026-11-19_3학년2학기_취업활동_아카이브/assets/2026-11-15_game-insight-night_connection.png',
      imageAlt: '게임 취업 밤 인터뷰 접속 화면',
      imageCaption: '보관된 접속 화면 · 학습 성과 미집계'
    })
  },
  {
    id: 'driving',
    name: '운전 연수',
    category: 'life',
    note: '1차 연수 · 2시간 30분',
    images: normImages(undefined, {
      image: 'assets/career/driving-parking.jpg',
      imageAlt: '유한대학교 유재라관 지하주차장 주차 증빙 사진',
      imageCaption: '1차 운전 연수 이후 학교까지 직접 주행 및 주차 완료'
    })
  },
  {
    id: 'capstone-expo',
    name: '캡스톤 경진대회',
    category: 'exploration',
    note: '경진대회 관람',
    images: normImages(undefined, {
      image: 'assets/career/capstone-expo.jpg',
      imageAlt: '2026학년도 캡스톤디자인 경진대회 관람 사진',
      imageCaption: '2026학년도 캡스톤디자인 경진대회 현장 관람 및 안내 리플릿 (2026.11.18)'
    })
  },
  {
    id: 'career-booster',
    name: '커리어 부스터',
    category: 'education',
    note: '커리어 부스터 프로그램 참여',
    images: normImages(
      [
        { src: 'assets/career/career-booster-p1.png', alt: '2026학년도 커리어 성장기 공모전 1페이지', caption: '2026학년도 커리어 성장기 공모전 성장 보고서 (1/2)', pdf: 'assets/career/career-booster-report.pdf' },
        { src: 'assets/career/career-booster-p2.png', alt: '2026학년도 커리어 성장기 공모전 2페이지', caption: '2026학년도 커리어 성장기 공모전 성장 보고서 (2/2)' }
      ]
    )
  }
];

export const CAREER_GROUP_MAP = new Map(CAREER_GROUPS.map((g) => [g.id, g]));
export const CAREER_CATEGORY_MAP = new Map(CAREER_CATEGORIES.map((c) => [c.id, c]));

export const CAREER_EVENTS: CareerEvent[] = [
  { id: 'e01', group: 'capstone', date: '2026-08-24', title: '팀 선정 · 개발 착수', kind: 'start', status: 'recorded', approximate: true, detail: '직접 제작한 웹 프로토타입과 기획 문서를 바탕으로 4인 캡스톤 팀원을 모집하고, Unity 클라이언트·공용 프로토콜·C# TCP 서버 개발에 착수했습니다.', images: normImages(undefined, { image: 'assets/career/capstone-prototype.png', imageAlt: 'Bid & Defence 웹 프로토타입 화면', imageCaption: '웹 프로토타입 및 기획 문서 기반 개발 착수' }) },
  { id: 'e02', group: 'nexon', date: '2026-09-05', title: '지원서 제출', kind: 'application', status: 'recorded', detail: '2026 넥토리얼 게임 프로그래머 직무에 지원서를 제출하며 실무 채용 서류 기준에 맞춰 프로젝트 경험을 정리했습니다.', images: normImages(undefined, { image: 'assets/career/nexon-apply.png', imageAlt: '넥토리얼 지원 관리 화면', imageCaption: '마이페이지 지원 내역 (2026.09.04 작성)' }) },
  { id: 'e03', group: 'mock', date: '2026-09-12', title: '대회 참가 신청', kind: 'application', status: 'recorded', detail: '교내 모의입사 경진대회에 지원하며 실전 이력서·자기소개서를 점검받기 위해 참가를 신청했습니다.', images: normImages(undefined, { image: 'assets/career/mock-apply.png', imageAlt: '2026학년도 모의입사 경진대회 신청완료 화면', imageCaption: '2026학년도 모의입사 경진대회 신청완료 내역' }) },
  { id: 'e04', group: 'portfolio', date: '2026-09-12', title: '대회 참가 신청', kind: 'application', status: 'recorded', detail: '2026학년도 포트폴리오 경진대회에 참여해 포트폴리오 구성 과정을 이수하고 총장 명의 이수증을 수료했습니다.', images: normImages([{ src: 'assets/career/portfolio-apply.png', alt: '2026학년도 포트폴리오 경진대회 신청완료 화면', caption: '신청완료 내역' }, { src: 'assets/career/portfolio-certificate.png', alt: '이수증', caption: '프로그램 이수 완료' }]) },
  { id: 'e05', group: 'nexon', date: '2026-09-12', title: 'AI 면접 응시', kind: 'interview', status: 'recorded', detail: '넥토리얼 AI 면접에 직접 응시해 온라인 면접 환경을 경험했으며, 이후 최종 불합격 안내를 받아 전형을 마무리했습니다.', images: normImages([{ src: 'assets/career/nexon-ai-interview.jpg', alt: '넥토리얼 AI 면접 안내 메일', caption: 'AI 면접 응시 안내' }, { src: 'assets/career/nexon-result.png', alt: '최종 결과 메일', caption: '최종 지원결과 안내' }]) },
  { id: 'e06', group: 'career-guide', date: '2026-09-16', title: '진로 프로그램 참여', kind: 'participation', status: 'recorded', detail: '학생상담센터에서 진행한 진로캠페인에 참여해 TCI 심리검사를 완료하고, 결과지를 통해 성향과 진로 방향을 점검했습니다.', images: normImages(undefined, { image: 'assets/career/career-guide-tci.png', imageAlt: 'TCI 결과지 메일', imageCaption: 'TCI 결과지 수령' }) },
  { id: 'e07', group: 'interview-class', date: '2026-09-28', title: '면접 대응 특강 청강', kind: 'lecture', status: 'recorded', detail: '고용노동부·교내 연계 2026 실전 면접 대응 특강을 수강하며 면접 답변 구조와 실전 태도를 학습했습니다.', images: normImages(undefined, { image: 'assets/career/interview-class.jpg', imageAlt: '특강 현장', imageCaption: '2026 실전 면접 대응 특강' }) },
  { id: 'e08', group: 'mock', date: '2026-09-30', title: '서류 합격', kind: 'pass', status: 'recorded', detail: '모의입사 경진대회 서류전형에 합격하여 대면 면접심사 대상자로 선정되었습니다.', images: normImages(undefined, { image: 'assets/career/mock-doc-pass.png', imageAlt: '서류 합격 메일', imageCaption: '서류전형 합격 및 면접심사 안내' }) },
  { id: 'e09', group: 'job-fair', date: '2026-09-30', title: '취업박람회 참여', kind: 'participation', status: 'recorded', detail: '2026 성남 IT기술기반 청년인재 취업박람회에 직접 참가해 현직 기업 부스 상담과 채용 동향을 탐색했습니다.', images: normImages(undefined, { image: 'assets/career/job-fair-badge.jpg', imageAlt: '취업박람회 명찰', imageCaption: '참가자 명찰' }) },
  { id: 'e10', group: 'capstone', date: '2026-10-07', title: '캡스톤 디자인 우수작품 선정', kind: 'selection', status: 'recorded', detail: '2026학년도 2학기 캡스톤 디자인 심사를 거쳐 우수작품(선발지원 32팀)으로 선정되었습니다.', images: normImages(undefined, { image: 'assets/career/capstone-selection.jpg', imageAlt: '캡스톤 선발 안내', imageCaption: '우수작품 선정 안내 (2026.10.07)' }) },
  { id: 'e11', group: 'mock', date: '2026-10-07', title: '면접심사 참여', kind: 'interview', status: 'recorded', detail: '5인 1조 대면 면접심사에 참여해 프로젝트 경험 기반 질의응답을 진행했습니다.', images: [] },
  { id: 'e12', group: 'mock', date: '2026-10-13', title: '장려상 수상', kind: 'award', status: 'recorded', detail: '모의입사 경진대회 최종 결과 장려상에 선정되었으며, 말 속도와 자세에 대한 구체적인 면접 피드백과 이수증을 받았습니다.', images: normImages([{ src: 'assets/career/mock-certificate.png', alt: '이수증', caption: '이수증' }, { src: 'assets/career/mock-result.png', alt: '장려상 메일', caption: '장려상 선정 및 피드백' }]) },
  { id: 'e13', group: 'comento', date: '2026-10-28', title: '직무부트캠프 합격', kind: 'pass', status: 'recorded', detail: '서울미래인재재단 제휴 코멘토 데이터 엔지니어 직무부트캠프에 최종 합격하여 5주간의 실무 교육 과정에 합류했습니다.', images: normImages(undefined, { image: 'assets/career/comento-pass.png', imageAlt: '합격 메일', imageCaption: '참여 확정 안내' }) },
  { id: 'e14', group: 'comento', date: '2026-11-01', title: '직무 에센스 강의 · Q&A', kind: 'lecture', status: 'recorded', detail: '1주차 라이브 세션에서 현직 데이터 엔지니어의 실제 업무, 요구 역량, 주차별 프로젝트 방향에 대한 강의를 수강했습니다.', images: normImages(undefined, { image: 'assets/career/comento-lecture1.png', imageAlt: '1주차 강의', imageCaption: '직무 에센스 강의' }) },
  { id: 'e15', group: 'comento', date: '2026-11-06', title: '1차 업무 진행', kind: 'assignment', status: 'recorded', note: 'MySQL Server · DBeaver · DDL/DML 실습', detail: 'MySQL Server·DBeaver·PARA 작업공간을 구축하고 8개 도메인 테이블 DDL/DML/ALTER 실습을 완료해 1차 업무 보고서를 제출했습니다.', images: normImages([{ src: 'assets/career/comento-task1-submit.png', alt: '1차 과제 제출', caption: '1차 과제 제출', pdf: 'assets/career/comento-task1-report.pdf' }, { src: 'assets/career/comento-task1-report.png', alt: '1차 보고서', caption: '1차 업무 보고서' }]) },
  { id: 'e16', group: 'comento', date: '2026-11-13', title: '2차 업무 진행', kind: 'assignment', status: 'recorded', note: '데이터 덤핑 · DBeaver ERD 실습', detail: '데이터 덤핑과 DBeaver ERD/리버스 ERD 문서를 학습·실습하여 2차 직무 과업을 제출했습니다.', images: normImages([{ src: 'assets/career/comento-task2-submit.png', alt: '2차 과제 제출', caption: '2차 과제 제출' }, { src: 'assets/career/comento-task2-erd.jpg', alt: 'DBeaver ERD', caption: 'DBeaver ERD 실습' }]) },
  { id: 'e17', group: 'comento', date: '2026-11-15', title: '과제 발표 · 멘토 피드백', kind: 'presentation', status: 'recorded', note: '데이터 엔지니어링 · 산업별 특성 특강', detail: '3주차 라이브 세션에 참여해 과제 진행 내용을 발표하고, 리드멘토로부터 2차 과제에 대한 1:1 피드백을 받았습니다.', images: normImages(undefined, { image: 'assets/career/comento-lecture2.png', imageAlt: '발표 및 피드백', imageCaption: '과제 발표 및 피드백' }) },
  { id: 'e18', group: 'game-night', date: '2026-11-15', title: '팀 소다 인터뷰 접속', kind: 'connection', status: 'recorded', note: '접속 화면 보관', detail: '게임 취업 밤 덕코프 팀 소다 인터뷰에 접속해 개발 비하인드 세션 화면을 기록으로 남겼습니다.', images: normImages(undefined, { image: '100_Projects/2026-11-19_3학년2학기_취업활동_아카이브/assets/2026-11-15_game-insight-night_connection.png', imageAlt: '접속 화면', imageCaption: '보관된 접속 화면' }) },
  { id: 'e19', group: 'driving', date: '2026-11-16', title: '1차 운전 연수', kind: 'training', status: 'recorded', durationMinutes: 150, detail: '운전 연수(2시간 30분) 이후 학교 유재라관 지하주차장까지 직접 주행해 안전하게 주차하며 실전 도로 주행 감각을 익혔습니다.', images: normImages(undefined, { image: 'assets/career/driving-parking.jpg', imageAlt: '주차 증빙', imageCaption: '주차 완료 증빙' }) },
  { id: 'e20', group: 'capstone-expo', date: '2026-11-18', title: '캡스톤 경진대회 관람', kind: 'visit', status: 'recorded', detail: '2026학년도 캡스톤디자인 경진대회 현장을 직접 관람하며 타 팀의 프로젝트 구성과 발표 방식을 벤치마킹했습니다.', images: normImages(undefined, { image: 'assets/career/capstone-expo.jpg', imageAlt: '경진대회 관람', imageCaption: '현장 관람' }) },
  { id: 'e22', group: 'comento', date: '2026-11-20', title: '3차 과제 진행', kind: 'assignment', status: 'recorded', note: 'MySQL 데이터 보안 및 인덱스 성능 개선', detail: 'MySQL 계정 분리·보안 정책 점검 및 Attendance 상관 서브쿼리 복합 인덱스(cost 9 → 8.25) 개선을 수행해 3차 보고서를 제출했습니다.', images: normImages([{ src: 'assets/career/comento-task3-submit.png', alt: '3차 과제 제출', caption: '3차 과제 제출', pdf: 'assets/career/comento-task3-report.pdf' }, { src: 'assets/career/comento-task3-report.png', alt: '3차 보고서', caption: '3차 업무 보고서' }]) },
  { id: 'e27', group: 'game-night', date: '2026-11-26', title: '출발! 게임여행 (퀘스트 편) 특강 참여', kind: 'lecture', status: 'recorded', note: '위쳐 3 · 사이버펑크 2077 퀘스트 특강', detail: '사용자를 몰입하게 만드는 게임별 특별한 퀘스트(위쳐 3·사이버펑크 2077)를 다룬 게임 취업 밤 특강에 참여했습니다.', images: normImages([{ src: 'assets/career/game-night-quest-1.jpg', alt: '퀘스트 편 배너', caption: '출발! 게임여행 배너' }, { src: 'assets/career/game-night-quest-2.jpg', alt: '위쳐 3 분석 슬라이드', caption: '퀘스트 사례 분석' }]) },
  { id: 'e24', group: 'comento', date: '2026-11-27', title: '4차 과제 진행', kind: 'assignment', status: 'recorded', note: '인구통계 데이터 적재 및 SQL 통계 분석', detail: '서울시 인구통계 CSV(455행)를 MySQL에 적재하고, WITH ROLLUP·가중 비율·타겟 자치구 분석까지 수행해 4차 업무 보고서를 제출했습니다.', images: normImages([{ src: 'assets/career/comento-task4-submit.png', alt: '4차 과제 제출', caption: '4차 과제 제출', pdf: 'assets/career/comento-task4-report.pdf' }, { src: 'assets/career/comento-task4-report.png', alt: '4차 보고서', caption: '4차 업무 보고서' }]) },
  { id: 'e25', group: 'comento', date: '2026-11-29', title: '5주차 마지막 강의 참여', kind: 'lecture', status: 'recorded', note: '데이터 엔지니어링 직무부트캠프 최종 세션', detail: '5주차 마지막 라이브 세션에 참여해 전체 과정 회고와 현직 데이터 엔지니어의 최종 Q&A·커리어 조언을 수강했습니다.', images: normImages(undefined, { image: 'assets/career/comento-lecture3.jpg', imageAlt: '5주차 세션', imageCaption: '최종 라이브 세션 참여' }) },
  { id: 'e23', group: 'comento', date: '2026-11-29', title: '데이터 엔지니어링 직무부트캠프 수료 완료', kind: 'completion', status: 'recorded', note: '전체 과제 및 최종 세션 수료증 발급', detail: '1~4차 직무 과업과 5주간의 라이브 세션을 모두 이수하고 코멘토 데이터베이스(DB) 직무부트캠프 수료증을 취득했습니다.', images: normImages(undefined, { image: 'assets/career/comento-certificate.png', imageAlt: '수료증', imageCaption: '최종 수료증' }) },
  { id: 'e21', group: 'career-booster', date: '2026-12-04', title: '커리어 부스터 참여', kind: 'participation', status: 'recorded', detail: '교내 일자리 지원팀 프로젝트에 참여한 이후 성장 보고서를 작성하며 회고하고 다음 성장의 발판으로 삼았습니다.', images: normImages([{ src: 'assets/career/career-booster-p1.png', alt: '성장 보고서 1페이지', caption: '성장 보고서 (1/2)', pdf: 'assets/career/career-booster-report.pdf' }, { src: 'assets/career/career-booster-p2.png', alt: '성장 보고서 2페이지', caption: '성장 보고서 (2/2)' }]) },
  { id: 'e26', group: 'capstone', date: '2026-12-06', title: '캡스톤 프로젝트 마무리', kind: 'completion', status: 'recorded', route: '/projects/project-04-capstone', linkLabel: '프로젝트 페이지 보기', note: '멀티플레이 캡스톤 개발 및 최종 발표 마무리', detail: 'Bid & Defence · RootMarket 캡스톤 프로젝트를 마무리했습니다. 프로젝트 상세 페이지에서 전체 구현 내용을 확인할 수 있습니다.', images: [] }
];

export const CAREER_MONTHLY = ['2026-08', '2026-09', '2026-10', '2026-11', '2026-12'].map((monthId) => {
  const count = CAREER_EVENTS.filter((e) => e.date.startsWith(monthId)).length;
  return {
    id: monthId,
    label: `${Number(monthId.slice(5))}월`,
    count
  };
});

export function buildCareerCsv(records: CareerEvent[]): string {
  const quote = (value: string | number | undefined) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const rows = [
    ['날짜', '활동', '단계', '상태', '시간(분)'],
    ...records.map((ev) => {
      const group = CAREER_GROUP_MAP.get(ev.group);
      return [
        ev.date + (ev.approximate ? ' 무렵' : ''),
        group?.name ?? ev.group,
        ev.title,
        ev.status === 'recorded' ? '활동 기록' : '예정',
        ev.durationMinutes ?? ''
      ];
    })
  ];
  return rows.map((r) => r.map(quote).join(',')).join('\r\n');
}

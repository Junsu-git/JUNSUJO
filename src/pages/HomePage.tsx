import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import DiagramBox from '../components/DiagramBox';
import {
  ACHIEVEMENTS,
  CAPABILITY_PILLARS,
  DIRECTORY_ITEMS,
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  type DirectoryItem
} from '../data/portfolioData';
import {
  isReducedMotion,
  mountKitLettersAssemble,
  mountKitLineCarriesColour
} from '../kit/runtime';

interface InspectorSystem {
  id: string;
  title: string;
  role: string;
  tag: string;
  crumb: string;
  summary: string;
  specs: { label: string; value: string }[];
  route: string;
  ctaLabel: string;
}

const INSPECTOR_SYSTEMS: InspectorSystem[] = [
  {
    id: 'capstone-net',
    title: '비드 앤 디펜스 · .NET TCP 멀티플레이',
    role: '팀장 · 클라이언트·서버',
    tag: 'TCP · Sync',
    crumb: 'Project 04 / Netcode & Sync',
    summary:
      'Unity 클라이언트와 C# .NET TCP 소켓 서버를 분리해 설계한 멀티플레이 디펜스 프로젝트. Supabase 원본 데이터를 서버 메모리 캐시로 로드해 무결성을 검증한 뒤, 16바이트 길이 프리픽스 패킷으로 클라이언트에 동기화합니다.',
    specs: [
      { label: '프로토콜', value: 'C# .NET TCP · 16B Length-Prefix Framing' },
      { label: '데이터 흐름', value: 'Supabase (원본) → 서버 인메모리 캐시·무결성 → Unity Client' },
      { label: '공용 규약', value: 'AI 협업 기반 Shared DTO · 패킷 분할/병합 테스트' },
      { label: '성과', value: '2026학년도 2학기 캡스톤 디자인 우수작품 선정' }
    ],
    route: '/projects/project-04-capstone',
    ctaLabel: '캡스톤 아키텍처 상세 보기'
  },
  {
    id: 'pharmacy-client',
    title: '내 약국에는 정상이 없다 · 4계층 클라이언트',
    role: '4인 팀장 · 리드 클라',
    tag: 'Unity · 4-Layer',
    crumb: 'Project 01 / Unity Client Architecture',
    summary:
      '손님의 증상에 맞춰 약을 처방·조제하는 1인칭 3D 경영 게임. UI가 규칙을 직접 수정하지 못하도록 Core → View → Rule → Actor 4계층으로 분리하고 Action·event 바인딩으로 결합도를 차단했습니다.',
    specs: [
      { label: '계층 분리', value: 'Core · View · Rule · Actor 단방향 의존성 구조' },
      { label: '비동기 제어', value: 'UniTask 기반 카메라 전환 시퀀스 및 입력 잠금' },
      { label: '에셋 파이프라인', value: 'CSV 18종 NPC 데이터 · Addressables 동적 조립 (89.4MB)' },
      { label: '검증', value: '24시간 영업 루프 · 3종 원형 메뉴 · NUnit 규칙 검증' }
    ],
    route: '/projects/project-01-pharmacy',
    ctaLabel: '약국 4계층 구조 상세 보기'
  },
  {
    id: 'nuri-queue',
    title: '누리살이 · 대기열 기반 생산 루프',
    role: 'PM · 메인 프로그래밍',
    tag: 'AI 기술상',
    crumb: 'Project 02 / Queue Production Loop',
    summary:
      '7단계 곡물 가공과 건물 대기열 동기화 규칙으로 구현한 2D 방치형 타이쿤. 오프라인 복귀 보상 계산과 생산 대기열 상태 전이를 결정론적으로 처리해 GameAify AI 기술상을 수상했습니다.',
    specs: [
      { label: '엔진 스택', value: 'Unity 6 · C# · BuildingQueue Pipeline' },
      { label: '핵심 로직', value: '7단계 곡물 가공 체인 & 오프라인 시간 복구 계산' },
      { label: 'AI 워크플로우', value: 'AI 병렬 설계 검증 후 코드 직접 리팩토링' },
      { label: '수상', value: 'GameAify AI 기술상 수상작' }
    ],
    route: '/projects/project-02-nuri',
    ctaLabel: '누리살이 상세 보기'
  },
  {
    id: 'comento-sql',
    title: 'SQLD · Comento 데이터 파이프라인 4차 과제',
    role: '직무부트캠프 수료',
    tag: 'SQLD · Tuning',
    crumb: 'Data Engineering / Schema & Tuning',
    summary:
      '게임 클라이언트와 운영 데이터를 연결하는 정합성 감각을 다진 실무 부트캠프 기록. MySQL 기반 ERD 모델링, 사용자 권한 격리, 실행 계획(Cost) 기반 인덱스 튜닝까지 4단계 과제를 완수했습니다.',
    specs: [
      { label: '자격 인증', value: 'SQLD (한국데이터산업진흥원 · 2024.12.13)' },
      { label: '1~2차 과제', value: 'MySQL DDL/DML 구축 & 서비스 도메인 ERD 정규화' },
      { label: '3~4차 과제', value: '권한 최소 분리 & EXPLAIN 실행 계획 인덱스 튜닝' },
      { label: '증빙 기록', value: '취업 활동 타임라인에 1~4차 리포트 PDF·캡처 수록' }
    ],
    route: '/career?view=timeline&cat=education',
    ctaLabel: '취업 활동에서 증빙 확인'
  },
  {
    id: 'erin-event',
    title: '에린의 조각 · 라이브 프로모션 인터랙션',
    role: '1인 기획 · 웹 구현',
    tag: 'UI · State',
    crumb: 'Project / Live Event Promotion',
    summary:
      '마비노기 모바일 1주년 가상 이벤트 페이지. 조건별 조각 수집 상태 머신과 키비주얼 톤앤매너를 단일 디자인 토큰 위에서 조율해 플레이어 보상 동선을 설계했습니다.',
    specs: [
      { label: '범위', value: '배너 키비주얼 디렉팅 + 인터랙티브 웹 이벤트 구현' },
      { label: '상태 제어', value: '미션 조건 해금 및 캘린더 출석 스탬프 추적' },
      { label: '아트 에셋', value: 'Hero V1 / V2 Nao 키비주얼 시안 및 앨범 시트 제작' }
    ],
    route: '/projects/sub-05-chuseok',
    ctaLabel: '프로모션 페이지 목록 보기'
  },
  {
    id: 'warrior-rules',
    title: '최후의 전사 · 물리 규칙·밸런싱',
    role: '5인 팀장 · 시스템·룰북',
    tag: 'System · A+',
    crumb: 'Project 03 / Strategy System',
    summary:
      '7×7×4 입체 피라미드 고저차와 동시 행동 공개 규칙을 5회 실물 플레이테스트로 검증한 4인 전략 보드게임. Figma 디지털 프로토타입·실물 3D 프린팅 기물·공식 룰북까지 완주했습니다.',
    specs: [
      { label: '코어 규칙', value: '7×7×4 고저차 사거리 보정 · 4클래스 동시 액션' },
      { label: '검증 과정', value: '5회 대면 플레이테스트 밸런스 패치 로그 기록' },
      { label: '산출물', value: '실물 보드판·카드 풀 세트·3D 기물·Figma 룰북 원페이저' }
    ],
    route: '/projects/project-03-warrior',
    ctaLabel: '최후의 전사 아카이브 보기'
  }
];

type DirectoryFilter = 'all' | DirectoryItem['category'];

const FILTER_TABS: { id: DirectoryFilter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'dev', label: '개발 구현' },
  { id: 'data', label: '데이터 · QA' },
  { id: 'design', label: '기획 · UX' },
  { id: 'coursework', label: '수업 과제 11종' }
];

const PIPELINE_DIAGRAM_SPEC = {
  layout: 'lanes',
  alt: 'Supabase 원본 데이터가 C# .NET TCP 서버 캐시와 무결성 검증을 거쳐 Unity 클라이언트로 동기화되는 흐름',
  input: { label: 'Supabase', icon: 'supabase', meta: 'Source DB' },
  core: { label: '.NET TCP', icon: 'ui:server', meta: 'Cache & Verify' },
  lanes: [
    { label: '무결성 검증', icon: 'ui:shield-check', done: true, sub: 'Checksum · 16B Frame' },
    { label: '4계층 매니저', icon: 'ui:layers', done: true, sub: 'Core → View → Rule' },
    { label: '상태 동기화', icon: 'ui:database', done: true, sub: 'CSV · Addressables' }
  ],
  output: { label: 'Unity Client', icon: 'unity', meta: '14 ms Sync', done: true }
};

const TOOLCHAIN_DIAGRAM_SPEC = {
  layout: 'hub',
  alt: '클라이언트 코어를 중심으로 Unity, PostgreSQL, Supabase, GitHub, TypeScript, Figma가 연결된 개발 툴체인',
  center: { label: 'Client Core', icon: 'ui:cpu' },
  spokes: [
    { label: 'Unity · C#', icon: 'unity' },
    { label: 'PostgreSQL', icon: 'postgres' },
    { label: 'Supabase', icon: 'supabase' },
    { label: 'GitHub', icon: 'github' },
    { label: 'TypeScript', icon: 'typescript' },
    { label: 'Figma', icon: 'figma' }
  ]
};

export default function HomePage() {
  const [selectedSystemId, setSelectedSystemId] = useState<string>(INSPECTOR_SYSTEMS[0].id);
  const [directoryFilter, setDirectoryFilter] = useState<DirectoryFilter>('all');

  // Hero 3-step loop card state (shows finished state first, cycles on desktop unless paused)
  const [stepCount, setStepCount] = useState<number>(3);
  const [stepPaused, setStepPaused] = useState<boolean>(false);
  const heroNoteRef = useRef<HTMLDivElement>(null);
  const inverseSectionRef = useRef<HTMLElement>(null);
  const statementSectionRef = useRef<HTMLElement>(null);

  const selectedSystem = useMemo(
    () => INSPECTOR_SYSTEMS.find((item) => item.id === selectedSystemId) ?? INSPECTOR_SYSTEMS[0],
    [selectedSystemId]
  );

  const filteredDirectory = useMemo(
    () =>
      directoryFilter === 'all'
        ? DIRECTORY_ITEMS
        : DIRECTORY_ITEMS.filter((item) => item.category === directoryFilter),
    [directoryFilter]
  );

  useEffect(() => {
    document.title = '조준수 | 게임 클라이언트 개발자';
  }, []);

  // Mount kit scroll moments cleanly
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    if (inverseSectionRef.current) {
      cleanups.push(mountKitLineCarriesColour(inverseSectionRef.current, { from: 'base', start: 0.42 }));
    }
    if (statementSectionRef.current) {
      cleanups.push(
        mountKitLettersAssemble(statementSectionRef.current, {
          heading: '.mo-la__type',
          spread: 0.9,
          from: 0.96,
          to: 0.52
        })
      );
    }
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  // Hero 3-step loop controller
  useEffect(() => {
    if (stepPaused || isReducedMotion()) {
      setStepCount(3);
      return;
    }

    let cancelled = false;
    let timer = 0;

    const runCycle = () => {
      if (cancelled) return;
      setStepCount(3);
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setStepCount(0);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setStepCount(1);
          timer = window.setTimeout(() => {
            if (cancelled) return;
            setStepCount(2);
            timer = window.setTimeout(() => {
              if (cancelled) return;
              setStepCount(3);
              timer = window.setTimeout(runCycle, 1800);
            }, 700);
          }, 700);
        }, 700);
      }, 1800);
    };

    runCycle();

    const card = heroNoteRef.current;
    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || stepPaused) return;
      window.clearTimeout(timer);
      runCycle();
    };
    card?.addEventListener('pointerenter', onPointerEnter);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      card?.removeEventListener('pointerenter', onPointerEnter);
    };
  }, [stepPaused]);

  return (
    <>
      {/* 1. HERO: Collage layout on green-black-bone + lit sage ground */}
      <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">
                구조로 증명하는
                <br />
                게임 클라이언트 개발자
              </h1>
              <p className="hero__lead">
                C · C# · Unity 클라이언트 구현부터 .NET TCP 프로토콜과 Supabase 캐시 파이프라인까지
                직접 연결합니다. 유한대학교 평점 4.5 / 4.5, 팀장 8회 이상 수행.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#showcase">
                  대표 시스템 보기
                </a>
                <Link className="btn btn--secondary" to="/career">
                  취업 활동 27건
                </Link>
              </div>
              <p className="hero__proof">
                SQLD 자격 취득 · Comento 데이터 직무부트캠프 수료 · GameAify AI 기술상
              </p>
            </div>

            <div
              className="hero__art span-6 start-7"
              role="img"
              aria-label="클라이언트 4계층 구조, TCP 프로토콜, Supabase 캐시 동기화 상태 창과 파이프라인 요약"
            >
              <div className="ly-piece ly-piece--main ui ui-panel ui-win" aria-hidden="true">
                <div className="ui-win__bar">
                  <span className="ui-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="ui-win__crumb">
                    Client Architecture <i>/</i> <b>Runtime Checks</b>
                  </span>
                  <span className="ui-spacer" />
                  <span className="ui-win__search">
                    <span className="ui-win__ph">Filter</span>
                    <span className="ui-kbd">/</span>
                  </span>
                </div>

                <div className="ui-win__body">
                  <div className="ui-win__side">
                    <span className="ui-win__nav is-on">
                      Runtime<em>5</em>
                    </span>
                    <span className="ui-win__nav">
                      Protocol<em>16B</em>
                    </span>
                    <span className="ui-win__nav">
                      Database<em>SQLD</em>
                    </span>
                    <span className="ui-win__nav">
                      Builds<em>15</em>
                    </span>
                    <span className="ui-win__label">Projects</span>
                    <span className="ui-win__nav">
                      <span className="ui-win__hash">#</span>Bid&amp;Def
                    </span>
                    <span className="ui-win__nav">
                      <span className="ui-win__hash">#</span>Nurisari
                    </span>
                  </div>

                  <div className="ui-win__main">
                    <div className="ui-win__cols">
                      <span>Module</span>
                      <span>Metric</span>
                      <span>State</span>
                    </div>
                    <ul className="ui-win__rows">
                      <li className="ui-win__row is-sel">
                        <span className="ui-avatar" data-tone="1">
                          4L
                        </span>
                        <div>
                          <span className="ui-win__who">Core → View → Rule → Actor</span>
                        </div>
                        <span className="ui-win__metric">4 Layers</span>
                        <span className="ui-win__st is-done">Isolated</span>
                      </li>
                      <li className="ui-win__row">
                        <span className="ui-avatar" data-tone="2">
                          NC
                        </span>
                        <div>
                          <span className="ui-win__who">.NET TCP Packet Framing</span>
                        </div>
                        <span className="ui-win__metric">16B Pref</span>
                        <span className="ui-win__st is-work">Streaming</span>
                      </li>
                      <li className="ui-win__row">
                        <span className="ui-avatar" data-tone="3">
                          DB
                        </span>
                        <div>
                          <span className="ui-win__who">Supabase → Server Cache</span>
                        </div>
                        <span className="ui-win__metric">Hash OK</span>
                        <span className="ui-win__st is-done">Verified</span>
                      </li>
                      <li className="ui-win__row">
                        <span className="ui-avatar" data-tone="4">
                          UT
                        </span>
                        <div>
                          <span className="ui-win__who">UniTask Input · Camera Lock</span>
                        </div>
                        <span className="ui-win__metric">0 Alloc</span>
                        <span className="ui-win__st is-done">Async OK</span>
                      </li>
                      <li className="ui-win__row">
                        <span className="ui-avatar" data-tone="5">
                          AD
                        </span>
                        <div>
                          <span className="ui-win__who">CSV 18 NPC · Addressables</span>
                        </div>
                        <span className="ui-win__metric">89.4 MB</span>
                        <span className="ui-win__st is-you">Packed</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="ly-piece ly-piece--note d-card" ref={heroNoteRef}>
                <div className="d-card__row">
                  <h5>Supabase → Unity Sync</h5>
                  <span className="d-chip">{stepCount >= 3 ? 'Connected' : 'Syncing'}</span>
                </div>
                <div className={`d-note__line${stepCount >= 1 ? '' : ' is-hidden'}`}>
                  <i>1</i>
                  <span>
                    <b>Supabase 원본</b> 스키마 시드 로드
                  </span>
                </div>
                <div className={`d-note__line${stepCount >= 2 ? '' : ' is-hidden'}`}>
                  <i>2</i>
                  <span>
                    <b>.NET TCP 서버</b> 캐시 무결성 검증
                  </span>
                </div>
                <div className={`d-note__line${stepCount >= 3 ? '' : ' is-hidden'}`}>
                  <i>✓</i>
                  <span>
                    <b>Unity 클라이언트</b> 실시간 상태 반영
                  </span>
                </div>
                <button
                  type="button"
                  className="loop-pause"
                  aria-label={stepPaused ? '단계 루프 재생' : '단계 루프 일시정지'}
                  aria-pressed={stepPaused}
                  onClick={() => setStepPaused((p) => !p)}
                >
                  {stepPaused ? (
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M2 1.5v7l6-3.5-6-3.5z" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M2 1.5h2v7H2zm4 0h2v7H6z" fill="currentColor" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. APP-FRAME SHOWCASE: Live interactive client/server inspector */}
      <section className="section" id="showcase" aria-labelledby="showcase-h">
        <div className="wrap">
          <div className="grid">
            <div className="span-5">
              <div className="section-head">
                <h2 id="showcase-h">
                  클라이언트와 서버를{' '}
                  <span className="muted">하나의 아키텍처 안에서 검증합니다.</span>
                </h2>
              </div>
            </div>
            <div className="span-6 start-7">
              <p className="hero__lead">
                항목을 클릭하면 실제 구현한 클라이언트 계층 구조, TCP 패킷 규약, SQL 파이프라인과
                검증 산출물을 바로 확인할 수 있습니다.
              </p>
              <p style={{ marginTop: 'var(--s-4)' }}>
                <a className="link" href="#directory">
                  전체 프로젝트 15종 · 수업 과제 11종 보기
                </a>
              </p>
            </div>
          </div>

          <div className="ui app" aria-label="핵심 구현 아키텍처 탐색기">
            <div className="app__pane">
              <div className="app__bar">
                <span>DELIVERABLES ({INSPECTOR_SYSTEMS.length})</span>
                <span>Click to inspect</span>
              </div>
              <div className="app__list" role="listbox" aria-label="아키텍처 선택">
                {INSPECTOR_SYSTEMS.map((sys) => {
                  const isSel = sys.id === selectedSystem.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      role="option"
                      aria-selected={isSel}
                      className={`app__item${isSel ? ' is-selected' : ''}`}
                      onClick={() => setSelectedSystemId(sys.id)}
                    >
                      <span className="app__item-title">{sys.title}</span>
                      <span className="app__item-tag">{sys.tag}</span>
                      <span className="app__item-role">{sys.role}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="app__pane">
              <div className="app__bar">
                <span>{selectedSystem.crumb}</span>
                <span>VERIFIED SPEC</span>
              </div>
              <div className="app__detail">
                <div>
                  <div className="app__detail-meta">
                    <span className="app__chip app__chip--accent">{selectedSystem.tag}</span>
                    <span className="app__chip">{selectedSystem.role}</span>
                  </div>
                  <h3 style={{ marginTop: 'var(--s-4)' }}>{selectedSystem.title}</h3>
                  <p className="app__detail-summary" style={{ marginTop: 'var(--s-3)' }}>
                    {selectedSystem.summary}
                  </p>
                </div>

                <dl className="app__specs">
                  {selectedSystem.specs.map((spec) => (
                    <div className="app__spec-row" key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="app__detail-foot">
                  <Link className="btn btn--primary" to={selectedSystem.route}>
                    {selectedSystem.ctaLabel}
                  </Link>
                  <Link className="link" to="/game-experience">
                    게임 분석 이력 39종 보기
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURE DIAGRAMS: Interactive animated node-and-pulse flow */}
      <section className="section" id="architecture" aria-labelledby="arch-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="arch-h">
              데이터, 프로토콜, 클라이언트.{' '}
              <span className="muted">세 레이어가 맞물리는 개발 파이프라인입니다.</span>
            </h2>
          </div>

          <div className="diagram-cards">
            <article className="card card--row">
              <h3>Supabase → TCP 캐시 → Unity 동기화</h3>
              <p>
                원본 DB를 신뢰하되 클라이언트가 직접 붙지 않도록 C# .NET TCP 서버가 캐시와 무결성
                검증을 수행합니다.
              </p>
              <div
                className="panel panel--inset panel--diagram"
                aria-label="Supabase에서 TCP 서버를 거쳐 Unity 클라이언트로 동기화되는 다이어그램"
              >
                <DiagramBox spec={PIPELINE_DIAGRAM_SPEC} />
              </div>
            </article>

            <article className="card card--row">
              <h3>클라이언트 코어와 데이터·협업 툴체인</h3>
              <p>
                Unity · C# 런타임 구현을 중심으로 PostgreSQL(SQLD), GitHub, TypeScript, Figma를
                하나의 흐름으로 운용합니다.
              </p>
              <div
                className="panel panel--inset panel--diagram"
                aria-label="클라이언트 코어와 연결된 개발 툴체인 허브 다이어그램"
              >
                <DiagramBox spec={TOOLCHAIN_DIAGRAM_SPEC} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. MOMENT 1 (line-carries-colour): Inverse warm bone band for 4 Core Capabilities */}
      <section
        className="section ground-inverse"
        id="capabilities"
        ref={inverseSectionRef}
        aria-labelledby="cap-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="cap-h">
              클라이언트 개발에 바로 투입되는{' '}
              <span className="muted">네 가지 실무 역량</span>
            </h2>
          </div>

          <div className="pillars-grid">
            {CAPABILITY_PILLARS.map((pillar) => (
              <article className="pillar-item" key={pillar.id}>
                <span className="pillar-item__num">
                  {pillar.index} · {pillar.badge}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.summary}</p>
                <ul className="checks" style={{ marginTop: 'var(--s-2)' }}>
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="pillar-item__tags">
                  <Link className="link" to={pillar.route}>
                    {pillar.linkLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORK (4 Core Systems) */}
      <section className="section" id="featured" aria-labelledby="feat-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="feat-h">
              대표 프로젝트 4선.{' '}
              <span className="muted">설계부터 검증까지 직접 완주한 기록입니다.</span>
            </h2>
          </div>

          <div className="featured-grid" style={{ marginBottom: 0 }}>
            {FEATURED_PROJECTS.map((project) => (
              <article className="card featured-card" key={project.id}>
                <div className="featured-card__meta">
                  <span>{project.index}</span>
                  <span>{project.metricBadge}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>

                <div className="featured-card__highlights">
                  <span>역할 · {project.role}</span>
                  <span>스택 · {project.tags.join(' · ')}</span>
                  {project.placeholderSummary && (
                    <span>구조 · {project.placeholderSummary.stack}</span>
                  )}
                </div>

                <div className="featured-card__actions">
                  <Link className="link" to={`/projects/${project.slug}`}>
                    케이스 스터디 열기
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROJECT ARCHIVE DIRECTORY (Calm filterable 11 Archive + 11 Coursework ledger) */}
      <section className="section" id="directory" aria-labelledby="dir-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="dir-h">
              전체 아카이브 디렉터리{' '}
              <span className="muted">11개 구현·분석 프로젝트 및 11종 과제.</span>
            </h2>
          </div>

          <div className="directory-bar">
            <div className="tabs" role="tablist" aria-label="아카이브 카테고리 필터">
              {FILTER_TABS.map((tab) => {
                const selected = directoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className="tab"
                    onClick={() => setDirectoryFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--muted)' }}>
              {filteredDirectory.length}개 항목 표시 중
            </span>
          </div>

          <div>
            {filteredDirectory.map((item) => (
              <Link className="directory-row" key={item.id} to={item.route}>
                <span className="directory-row__code">
                  {item.index} · {item.categoryLabel}
                </span>
                <span className="directory-row__title">{item.title}</span>
                <span className="directory-row__role">
                  {item.kicker} — {item.tags.join(' · ')}
                </span>
                <span className="directory-row__arrow link">보기</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MOMENT 2 (letters-assemble) + CREDENTIALS LEDGER before close */}
      <section
        className="section ground-surface"
        id="credentials"
        ref={statementSectionRef}
        aria-labelledby="cred-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="cred-h" className="mo-la__type statement-lead">
              작동하는 구조로 증명합니다
            </h2>
          </div>

          <div className="ledger-split">
            <div className="ledger-col-left">
              <div className="ledger-heading">학력 및 주요 이력</div>
              <ul className="rows">
                {EDUCATION_TIMELINE.map((edu) => (
                  <li key={edu.title}>
                    <span className="rows__name">
                      {edu.title}
                      <small style={{ display: 'block', fontWeight: 400, color: 'var(--muted)' }}>
                        {edu.subtitle} · {edu.note}
                      </small>
                    </span>
                    <span className="rows__value">{edu.period}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ledger-col-right">
              <div className="ledger-heading">자격 · 수상 · 직무 이수</div>
              <ul className="rows">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.text}>
                    <span className="rows__name">
                      {'route' in ach && ach.route ? (
                        <Link className="link" to={ach.route}>
                          {ach.text}
                        </Link>
                      ) : (
                        ach.text
                      )}
                    </span>
                    <span className="rows__value">{ach.kind}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { type CSSProperties, startTransition, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ChapterRail from '../components/ChapterRail';
import { SearchIcon } from '../components/Icons';
import ProjectCarouselCard from '../components/ProjectCarouselCard';
import SystemBlueprint from '../components/SystemBlueprint';
import {
  ACHIEVEMENTS,
  CAPABILITY_PILLARS,
  COMPETENCY_BARS,
  DIRECTORY_ITEMS,
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  HERO_PILLARS_PREVIEW,
  type DirectoryItem
} from '../data/portfolioData';
import { type ChapterDef, useChapterSnap } from '../hooks/useChapterSnap';

type DirectoryFilter = 'all' | DirectoryItem['category'];

const HOME_CHAPTERS: readonly ChapterDef[] = [
  { id: 'hero', num: '01', label: 'INTRO' },
  { id: 'skills', num: '02', label: 'SKILLS' },
  { id: 'architecture', num: '03', label: 'BLUEPRINT' },
  { id: 'featured-projects', num: '04', label: 'BUILDS' },
  { id: 'directory', num: '05', label: 'ARCHIVE' },
  { id: 'credentials', num: '06', label: 'PROFILE' }
];

const DIRECTORY_FILTERS: { id: DirectoryFilter; label: string }[] = [
  { id: 'all', label: '전체 (11)' },
  { id: 'dev', label: '개발 구현' },
  { id: 'design', label: '기획 · UX' },
  { id: 'data', label: '데이터 · QA' },
  { id: 'coursework', label: '과제 컬렉션' }
];

interface HeroStageItem {
  id: string;
  tabLabel: string;
  code: string;
  badge: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  route: string;
}

const HERO_STAGE_ITEMS: HeroStageItem[] = [
  {
    id: 'capstone',
    tabLabel: '01 TCP',
    code: 'BUILD 04 · NETCODE',
    badge: '캡스톤 우수작품',
    title: '비드 앤 디펜스 · RootMarket',
    summary: 'Unity 클라이언트 + C# .NET TCP 소켓 서버 분리 설계 및 Supabase 캐시 무결성 검증',
    image: './assets/career/capstone-prototype.png',
    alt: '비드 앤 디펜스 웹 프로토타입 및 공용 프로토콜 설계 화면',
    route: '/projects/project-04-capstone'
  },
  {
    id: 'warrior',
    tabLabel: '02 BOARD',
    code: 'BUILD 03 · SYSTEM',
    badge: '플레이테스트 5회 · A+',
    title: '최후의 전사 · 4단 입체 전략',
    summary: '7×7×4 피라미드 고저차 규칙을 실물 보드·3D 기물·Figma 프로토타입으로 완주',
    image: './assets/warrior/warrior-real-board.jpg',
    alt: '직접 제작한 7x7x4 4단계 입체 피라미드 보드판 실물',
    route: '/projects/project-03-warrior'
  },
  {
    id: 'erin',
    tabLabel: '03 EVENT',
    code: 'LIVE UI · PROMO',
    badge: '키비주얼 · 웹 구현',
    title: '에린의 조각 · 라이브 웹 이벤트',
    summary: '마비노기 모바일 1주년 가상 이벤트 페이지 키비주얼 디렉팅 및 상태 머신 UI 구현',
    image: './assets/erins-fragments/event-banner-v2-nao.png',
    alt: '에린의 조각 이벤트 키비주얼 배너 V2',
    route: '/projects/sub-05-chuseok'
  },
  {
    id: 'genshin',
    tabLabel: '04 DATA',
    code: 'BM · TELEMETRY',
    badge: '확률 시뮬레이션',
    title: '원신 7.4 BM 개편 · 기원 시뮬레이터',
    summary: '천장 확률 비용 시뮬레이션 차트와 패키지 효율 분석을 인터랙티브 웹 리포트로 제작',
    image: './assets/genshin-bm/chart-02-pity-cost-simulation.png',
    alt: '원신 BM 천장 비용 시뮬레이션 차트',
    route: '/assignments/assignment-08'
  }
];

function delayStyle(ms: number): CSSProperties {
  return { '--ch-delay': `${ms}ms` } as CSSProperties;
}

const WAVE_DELAYS = [0, 75, 135, 185, 225, 255];

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [heroStageIdx, setHeroStageIdx] = useState(0);
  const [dirFilter, setDirFilter] = useState<DirectoryFilter>('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const { activeIndex, enteredIds, scrollProgress, scrollToChapter } =
    useChapterSnap(HOME_CHAPTERS);

  const activeHeroStage = HERO_STAGE_ITEMS[heroStageIdx] ?? HERO_STAGE_ITEMS[0];

  useEffect(() => {
    document.title = '조준수 | 게임 클라이언트 개발자 포트폴리오';
  }, []);

  useEffect(() => {
    const section = searchParams.get('section');
    if (!section) return;
    const chapterIdx = HOME_CHAPTERS.findIndex((c) => c.id === section);
    if (chapterIdx >= 0) {
      scrollToChapter(chapterIdx);
    } else {
      const el = document.getElementById(section);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [searchParams, scrollToChapter]);

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ko');
  const filteredDirectory = DIRECTORY_ITEMS.filter((item) => {
    if (dirFilter !== 'all' && item.category !== dirFilter) return false;
    if (!normalizedQuery) return true;
    const haystack = `${item.title} ${item.kicker} ${item.description} ${item.tags.join(' ')}`.toLocaleLowerCase('ko');
    return haystack.includes(normalizedQuery);
  });

  return (
    <>
      <ChapterRail
        chapters={HOME_CHAPTERS}
        activeIndex={activeIndex}
        scrollProgress={scrollProgress}
        onSelect={scrollToChapter}
      />

      {/* CH 01 · HERO STAGE */}
      <section
        id="hero"
        className="hero-band chapter-slide"
        data-entered="true"
        aria-labelledby="hero-heading"
      >
        <div className="hero-stage-shell">
          <div className="hero-stage-grid">
            <div className="hero-copy-col">
              <div className="hero-status-pill hero-choreo" style={delayStyle(0)}>
                <span className="status-dot" aria-hidden="true" />
                <span>
                  게임 클라이언트 개발자 지망 · 유한대 3학년 평점{' '}
                  <span style={{ whiteSpace: 'nowrap' }}>4.5 / 4.5</span>
                </span>
              </div>

              <h1 id="hero-heading" className="hero-headline hero-choreo" style={delayStyle(70)}>
                구조로 완성하는
                <br />
                게임 클라이언트 개발자,
                <br />
                조준수입니다.
              </h1>

              <p className="hero-subcopy hero-choreo" style={delayStyle(130)}>
                <span translate="no">C · C# · Unity</span>를 기반으로 게임 클라이언트 구조를 직접
                설계·구현하며, <span translate="no">Supabase → .NET TCP 서버 캐시·무결성 → 클라이언트</span>{' '}
                네트워크 연동, <span translate="no">SQLD</span> 데이터 역량, AI 실전 협업까지
                하나의 파이프라인으로 연결합니다.
              </p>

              <div className="hero-cta-row hero-choreo" style={delayStyle(180)}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => scrollToChapter(3)}
                >
                  대표 프로젝트 4종
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => scrollToChapter(2)}
                >
                  아키텍처 블루프린트
                </button>
                <Link to="/career" className="btn-ghost">
                  취업 활동 27건 →
                </Link>
              </div>
            </div>

            <div
              className="hero-showcase-frame hud-frame hero-choreo"
              style={delayStyle(120)}
              aria-label="대표 빌드 프리뷰 스테이지"
            >
              <div className="hero-stage-bar">
                <span translate="no">{activeHeroStage.code}</span>
                <span className="chip chip-amber">{activeHeroStage.badge}</span>
              </div>

              <Link
                key={activeHeroStage.id}
                to={activeHeroStage.route}
                className="hero-stage-viewport stage-swap"
                style={{ display: 'block' }}
              >
                <img src={activeHeroStage.image} alt={activeHeroStage.alt} />
              </Link>

              <div key={`${activeHeroStage.id}-cap`} className="hero-stage-caption stage-swap">
                <div className="hero-stage-meta">
                  <h2 className="hero-stage-title">{activeHeroStage.title}</h2>
                  <Link
                    to={activeHeroStage.route}
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--accent-primary)',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    상세 열기 →
                  </Link>
                </div>
                <p className="hero-stage-desc">{activeHeroStage.summary}</p>
              </div>

              <div className="hero-stage-tabs" role="tablist" aria-label="프리뷰 빌드 전환">
                {HERO_STAGE_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroStageIdx}
                    className="hero-stage-tab"
                    onClick={() => setHeroStageIdx(idx)}
                  >
                    {item.tabLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-spec-bar hero-choreo" style={delayStyle(230)} aria-label="핵심 역량 요약">
            {HERO_PILLARS_PREVIEW.map((item) => (
              <div key={item.label} className="hero-spec-cell">
                <span translate="no">{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="hero-scroll-cue hero-choreo"
            style={delayStyle(280)}
            onClick={() => scrollToChapter(1)}
            aria-label="02 핵심 역량 섹션으로 스크롤"
          >
            <span translate="no">SCROLL · 02 SKILLS</span>
            <span className="hero-scroll-cue-arrow" aria-hidden="true">
              ↓
            </span>
          </button>
        </div>
      </section>

      {/* CH 02 · 4 CORE CAPABILITIES BENTO */}
      <section
        id="skills"
        className="chapter-slide"
        data-entered={enteredIds.has('skills') ? 'true' : 'false'}
        aria-labelledby="skills-heading"
      >
        <div className="section-wrap">
          <div className="section-head ch-anim" style={delayStyle(0)}>
            <div>
              <span className="section-kicker" translate="no">
                <span className="ch-line" aria-hidden="true" />
                02 · CORE COMPETENCIES
              </span>
              <h2 id="skills-heading" className="section-title">
                게임 클라이언트 현업에 연결되는 4대 실무 역량
              </h2>
              <p className="section-desc">
                단일 화면 구현에 머무르지 않고 계층 분리, TCP 서버·캐시 무결성 연동, SQL 데이터
                정합성, AI 협업 워크플로우까지 직접 검증했습니다.
              </p>
            </div>
            <Link to="/career" className="btn-secondary">
              직무 활동·증빙 27건 보기
            </Link>
          </div>

          <div className="bento-grid">
            {CAPABILITY_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.id}
                className="bento-card bento-span-6 ch-anim"
                style={delayStyle(WAVE_DELAYS[Math.min(idx + 1, WAVE_DELAYS.length - 1)])}
              >
                <div>
                  <div className="bento-card-head">
                    <div>
                      <span className="chip chip-accent" translate="no" style={{ marginBottom: 10 }}>
                        {pillar.index} · {pillar.badge}
                      </span>
                      <h3>{pillar.title}</h3>
                    </div>
                  </div>
                  <p style={{ margin: '10px 0 0', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {pillar.summary}
                  </p>
                  <ul className="bento-list">
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
                  <Link
                    to={pillar.route}
                    style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent-primary)' }}
                  >
                    {pillar.linkLabel} →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="panel-card ch-anim" style={{ marginTop: 22, ...delayStyle(240) }}>
            <div className="bento-card-head" style={{ marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '1.02rem' }}>영역별 실전 적용 비중</h3>
              <span className="chip" translate="no">
                CLIENT · SERVER · DATA · TEAM
              </span>
            </div>
            <div className="bar-meter-list">
              {COMPETENCY_BARS.map((bar, idx) => (
                <div key={bar.label} className="bar-meter-row">
                  <span className="bar-meter-label">{bar.label}</span>
                  <div className="bar-meter-track" aria-hidden="true">
                    <div
                      className="bar-meter-fill ch-meter-fill"
                      style={{ width: `${bar.pct}%`, ...delayStyle(180 + idx * 55) }}
                    />
                  </div>
                  <span className="bar-meter-val">{bar.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CH 03 · INTERACTIVE SYSTEM BLUEPRINT */}
      <section
        id="architecture"
        className="chapter-slide section-divider"
        data-entered={enteredIds.has('architecture') ? 'true' : 'false'}
        aria-labelledby="arch-heading"
      >
        <div className="section-wrap">
          <div className="section-head ch-anim" style={delayStyle(0)}>
            <div>
              <span className="section-kicker" translate="no">
                <span className="ch-line" aria-hidden="true" />
                03 · SYSTEM BLUEPRINT
              </span>
              <h2 id="arch-heading" className="section-title">
                클라이언트 · TCP 서버 · SQL 로그 인터랙티브 구조도
              </h2>
              <p className="section-desc">
                각 탭과 아키텍처 노드를 선택하면 실제 프로젝트에서 적용한 계층 책임과 프로토콜 규약을
                확인할 수 있습니다.
              </p>
            </div>
          </div>

          <div className="ch-anim" style={delayStyle(100)}>
            <SystemBlueprint />
          </div>
        </div>
      </section>

      {/* CH 04 · FEATURED PROJECTS 4-UP SHOWCASE */}
      <section
        id="featured-projects"
        className="chapter-slide section-divider"
        data-entered={enteredIds.has('featured-projects') ? 'true' : 'false'}
        aria-labelledby="featured-heading"
      >
        <div className="section-wrap">
          <div className="section-head ch-anim" style={delayStyle(0)}>
            <div>
              <span className="section-kicker" translate="no">
                <span className="ch-line" aria-hidden="true" />
                04 · FEATURED BUILDS
              </span>
              <h2 id="featured-heading" className="section-title">
                대표 프로젝트 4선
              </h2>
              <p className="section-desc">
                클라이언트 4계층 아키텍처, AI 기술상 수상작, 실물 플레이테스트 전략 보드게임,
                멀티플레이 TCP 캡스톤까지 완주한 핵심 결과물입니다.
              </p>
            </div>
            <Link to="/game-experience" className="btn-secondary">
              게임 플레이 이력 39종
            </Link>
          </div>

          <div className="featured-projects-grid">
            {FEATURED_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className="ch-anim"
                style={delayStyle(WAVE_DELAYS[Math.min(idx + 1, WAVE_DELAYS.length - 1)])}
              >
                <ProjectCarouselCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CH 05 · FULL DIRECTORY & COURSEWORK ARCHIVE */}
      <section
        id="directory"
        className="chapter-slide section-divider"
        data-entered={enteredIds.has('directory') ? 'true' : 'false'}
        aria-labelledby="dir-heading"
      >
        <div className="section-wrap">
          <div className="section-head ch-anim" style={delayStyle(0)}>
            <div>
              <span className="section-kicker" translate="no">
                <span className="ch-line" aria-hidden="true" />
                05 · COMPLETE ARCHIVE
              </span>
              <h2 id="dir-heading" className="section-title">
                전체 프로젝트 · 데이터 분석 · 수업 과제 11종
              </h2>
            </div>
            <span className="chip tabular" role="status" aria-live="polite">
              {filteredDirectory.length}개 항목 표시 중
            </span>
          </div>

          <div className="filter-toolbar ch-anim" style={delayStyle(80)}>
            <div className="pill-group" role="group" aria-label="아카이브 카테고리 필터">
              {DIRECTORY_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className="filter-pill"
                  aria-pressed={dirFilter === tab.id}
                  onClick={() => setDirFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <label className="search-field">
              <SearchIcon size={16} />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  const next = e.target.value;
                  setSearchInput(next);
                  startTransition(() => setSearchQuery(next));
                }}
                placeholder="프로젝트명, 기술 스택 검색…"
                aria-label="프로젝트 검색"
              />
            </label>
          </div>

          {filteredDirectory.length > 0 ? (
            <div className="directory-grid">
              {filteredDirectory.map((item, idx) => (
                <Link
                  key={item.id}
                  to={item.route}
                  className="directory-card ch-anim"
                  style={delayStyle(WAVE_DELAYS[Math.min(idx, 5)])}
                >
                  {item.image ? (
                    <div className="directory-card-thumb">
                      <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                    </div>
                  ) : null}
                  <div className="directory-card-meta">
                    <span translate="no">{item.index}</span>
                    <span className="chip">{item.categoryLabel}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {item.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="directory-card-foot">
                    <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                      {item.kicker}
                    </span>
                    <span>열기 →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="panel-card" style={{ textAlign: 'center', padding: 40 }}>
              <p style={{ margin: '0 0 12px' }}>검색 조건과 일치하는 프로젝트가 없습니다.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setDirFilter('all');
                  setSearchInput('');
                  setSearchQuery('');
                }}
              >
                전체 아카이브 보기
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CH 06 · EDUCATION & ACHIEVEMENTS */}
      <section
        id="credentials"
        className="chapter-slide section-divider"
        data-entered={enteredIds.has('credentials') ? 'true' : 'false'}
        aria-labelledby="cred-heading"
      >
        <div className="section-wrap">
          <div className="section-head ch-anim" style={delayStyle(0)}>
            <div>
              <span className="section-kicker" translate="no">
                <span className="ch-line" aria-hidden="true" />
                06 · EDUCATION &amp; CREDENTIALS
              </span>
              <h2 id="cred-heading" className="section-title">
                학력, 자격 및 주요 수상 이력
              </h2>
            </div>
          </div>

          <div className="credentials-grid">
            <div className="panel-card ch-anim" style={delayStyle(80)}>
              <h3 className="panel-card-title">학력 및 병역 타임라인</h3>
              <ul className="timeline-list">
                {EDUCATION_TIMELINE.map((edu) => (
                  <li key={edu.title} className="timeline-item">
                    <div className="timeline-head">
                      <strong>{edu.title}</strong>
                      <span className="chip">{edu.badge}</span>
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: '0.78rem', color: 'var(--accent-primary)' }}
                    >
                      {edu.period}
                    </span>
                    <p>
                      {edu.subtitle} · {edu.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel-card ch-anim" style={delayStyle(150)}>
              <h3 className="panel-card-title">자격 · 수상 · 직무 이수 (8건)</h3>
              <ul className="achievement-list">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.text} className="achievement-row">
                    <span className="chip chip-accent" style={{ justifyContent: 'center' }}>
                      {ach.kind}
                    </span>
                    {'route' in ach && ach.route ? (
                      <Link
                        to={ach.route}
                        style={{ color: 'var(--text-primary)', fontWeight: 600 }}
                      >
                        {ach.text} →
                      </Link>
                    ) : (
                      <span>{ach.text}</span>
                    )}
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

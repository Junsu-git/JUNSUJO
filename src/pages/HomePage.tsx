import { type ReactNode, startTransition, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HeroInspector } from '../components/HeroInspector';
import {
  CopyIcon,
  ExternalIcon,
  SearchIcon
} from '../components/Icons';
import { ProjectCarouselCard } from '../components/ProjectCarouselCard';
import {
  ACHIEVEMENTS,
  CAPABILITY_PILLARS,
  COMPETENCY_BARS,
  DIRECTORY_ITEMS,
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  HERO_METRICS,
  HERO_PILLARS_PREVIEW,
  PORTFOLIO_EMAIL,
  PORTFOLIO_GITHUB
} from '../data/portfolioData';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

type DirectoryFilter = 'all' | 'dev' | 'design' | 'data' | 'coursework';

const DIRECTORY_FILTERS: { id: DirectoryFilter; label: string }[] = [
  { id: 'all', label: '전체 (11)' },
  { id: 'dev', label: '개발 구현' },
  { id: 'design', label: '기획 · UX' },
  { id: 'data', label: '데이터 · QA' },
  { id: 'coursework', label: '과제 컬렉션' }
];

function RevealSection({
  id,
  className = 'section-wrap',
  labelledBy,
  children
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();
  return (
    <section
      ref={ref}
      id={id}
      className={`${className} reveal-block${visible ? ' is-visible' : ''}`}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  );
}

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [dirFilter, setDirFilter] = useState<DirectoryFilter>('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { copyEmail } = useCopyEmail();

  useEffect(() => {
    document.title = '조준수 | 게임 클라이언트 개발자 포트폴리오';
  }, []);

  useEffect(() => {
    const section = searchParams.get('section');
    if (!section) return;
    const el = document.getElementById(section);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }, [searchParams]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ko');
  const filteredDirectory = DIRECTORY_ITEMS.filter((item) => {
    if (dirFilter !== 'all' && item.category !== dirFilter) return false;
    if (!normalizedQuery) return true;
    const haystack = `${item.title} ${item.kicker} ${item.description} ${item.tags.join(' ')}`.toLocaleLowerCase('ko');
    return haystack.includes(normalizedQuery);
  });

  return (
    <>
      {/* 1ST SCREEN: FULL-VIEWPORT ARCHITECTURAL CLIENT HERO */}
      <section className="hero-band" aria-labelledby="hero-heading">
        <div className="hero-opening">
          <div className="hero-opening-center">
            <div className="hero-status-pill hero-enter-decor">
              <span className="status-dot" aria-hidden="true" />
              <span>게임 클라이언트 개발자 지망 · 유한대 게임콘텐츠전공 3학년 (4.5 / 4.5)</span>
            </div>

            <h1 id="hero-heading" className="hero-headline hero-enter-lead">
              게임 클라이언트 개발자,
              <br />
              조준수입니다.
            </h1>

            <p className="hero-subcopy hero-enter-support-1">
              <span translate="no">C · C# · Unity</span>를 기반으로 게임 클라이언트 구조를 직접 구현하며,
              네트워크·서버 데이터 연동(<span translate="no">Supabase → 서버 캐시·무결성 → 클라이언트</span>),{' '}
              <span translate="no">SQLD</span> 데이터 역량, 그리고 AI 활용 개발 생산성까지 연결합니다.
            </p>

            <div className="hero-cta-row hero-enter-support-2">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection('skills')}
              >
                4대 핵심 역량 보기
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => scrollToSection('featured-projects')}
              >
                대표 프로젝트 4종
              </button>
              <Link to="/career" className="btn-ghost">
                취업 활동 27건
              </Link>
            </div>

            <div className="hero-spec-bar hero-enter-support-2" aria-label="클라이언트 개발 핵심 역량 4가지">
              {HERO_PILLARS_PREVIEW.map((item) => (
                <div key={item.label} className="hero-spec-cell">
                  <span translate="no">{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="hero-scroll-cue"
            onClick={() => scrollToSection('skills')}
            aria-label="아래로 스크롤하여 핵심 역량과 프로젝트 보기"
          >
            <svg width="24" height="40" viewBox="0 0 26 44" fill="none" aria-hidden="true">
              <rect x="3" y="2" width="20" height="30" rx="10" stroke="currentColor" strokeWidth="2" />
              <rect className="hero-scroll-wheel" x="11.75" y="7" width="2.5" height="5.5" rx="1.25" fill="currentColor" />
              <path d="M8.5 36.5L13 41L17.5 36.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span translate="no">Scroll</span>
          </button>
        </div>
      </section>

      {/* SECTION 01: 4 CORE CLIENT CAPABILITIES + LEADERSHIP */}
      <RevealSection id="skills" labelledBy="skills-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              01 · CLIENT DEVELOPER CAPABILITIES
            </span>
            <h2 id="skills-heading" className="section-title">
              클라이언트 개발을 중심으로 쌓은 4가지 역량
            </h2>
            <p className="section-desc">
              단순히 동작만 하는 코드가 아니라, 서버·데이터와 안전하게 연결되고 팀과 끝까지 완주할 수 있는 클라이언트 역량을 준비했습니다.
            </p>
          </div>
          <Link to="/projects/sub-11-coursework" className="btn-secondary">
            수업 과제 11종 보기
          </Link>
        </div>

        <div className="bento-grid">
          {CAPABILITY_PILLARS.map((pillar) => (
            <article key={pillar.id} className="bento-card bento-span-6">
              <div>
                <div className="bento-card-head">
                  <div>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-primary)', fontWeight: 700 }} translate="no">
                      PILLAR {pillar.index}
                    </span>
                    <h3 style={{ marginTop: 4 }}>{pillar.title}</h3>
                  </div>
                  <span className="chip chip-accent" translate="no">
                    {pillar.badge}
                  </span>
                </div>
                <p style={{ margin: '10px 0 0', fontSize: '0.91rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.55 }}>
                  {pillar.summary}
                </p>
                <ul className="bento-list">
                  {pillar.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Link to={pillar.route} className="btn-ghost" style={{ paddingLeft: 0 }}>
                  {pillar.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="leadership-banner">
          <div style={{ maxWidth: '58ch' }}>
            <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-emerald)' }} translate="no">
              TEAM LEADERSHIP &amp; OWNERSHIP
            </span>
            <h3 style={{ margin: '4px 0 6px', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
              학부 프로젝트 다수 팀장 수행으로 기른 완주 책임감
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              4~5인 팀 프로젝트(약국 경영 게임, 누리살이, 최후의 전사, 캡스톤 비드 앤 디펜스 등)에서 팀장·리드 개발자를 맡아
              역할 경계를 나누고, 일정 지연이나 방향 전환 시 팀원 간 합의를 이끌어 최종 빌드까지 책임졌습니다.
            </p>
          </div>
          <div className="leadership-banner-stats">
            {HERO_METRICS.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* SECTION 02: INTERACTIVE ARCHITECTURE PREVIEW + COMPETENCY EVIDENCE */}
      <RevealSection id="architecture" className="section-wrap section-divider" labelledBy="arch-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              02 · SYSTEM ARCHITECTURE PREVIEW
            </span>
            <h2 id="arch-heading" className="section-title">
              클라이언트 · 서버 · 데이터 연동 구조 살펴보기
            </h2>
            <p className="section-desc">
              탭을 전환해 Unity 4계층 구조, Supabase→서버 캐시·무결성→클라이언트 연동 흐름, 4계층 플레이 로깅을 바로 확인할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="credentials-grid" style={{ alignItems: 'start' }}>
          <HeroInspector />

          <div className="panel-card">
            <div className="bento-card-head" style={{ marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>역량별 실증 분포</h3>
              <span className="chip" translate="no">
                Evidence
              </span>
            </div>
            <div className="bar-meter-list">
              {COMPETENCY_BARS.map((bar) => (
                <div key={bar.label} className="bar-meter-row">
                  <span className="bar-meter-label">{bar.label}</span>
                  <div className="bar-meter-track" aria-hidden="true">
                    <div className="bar-meter-fill" style={{ width: `${bar.pct}%` }} />
                  </div>
                  <span className="bar-meter-val">{bar.count}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--border-hairline)', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/career" className="btn-secondary" style={{ minHeight: 38, fontSize: '0.84rem' }}>
                취업 활동 27건 보기
              </Link>
              <Link to="/game-experience" className="btn-secondary" style={{ minHeight: 38, fontSize: '0.84rem' }}>
                게임 플레이 이력 39종
              </Link>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 03: FEATURED PROJECTS (2x2) */}
      <RevealSection id="featured-projects" className="section-wrap section-divider" labelledBy="featured-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              03 · FEATURED PROJECTS
            </span>
            <h2 id="featured-heading" className="section-title">
              대표 프로젝트
            </h2>
            <p className="section-desc">
              직접 아키텍처를 설계하고 팀장 · 메인 프로그래머로 완주한 4개의 핵심 프로젝트입니다.
            </p>
          </div>
          <span className="chip" translate="no">
            01 — 04
          </span>
        </div>

        <div className="featured-grid">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCarouselCard key={project.id} project={project} />
          ))}
        </div>
      </RevealSection>

      {/* SECTION 04: OTHER PROJECTS & COURSEWORK DIRECTORY */}
      <RevealSection id="other-projects" className="section-wrap section-divider" labelledBy="other-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              04 · FULL ARCHIVE
            </span>
            <h2 id="other-heading" className="section-title">
              그 외 프로젝트 및 아카이브
            </h2>
            <p className="section-desc">
              개발 프로토타입, UX/UI 기획서, 게임 로그 데이터 분석과 11종 수업 과제 컬렉션을 분야별로 탐색할 수 있습니다.
            </p>
          </div>
          <span className="chip tabular">{filteredDirectory.length} / 11 표시</span>
        </div>

        <div className="filter-toolbar">
          <div className="pill-group" role="group" aria-label="아카이브 분야 필터">
            {DIRECTORY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="filter-pill"
                aria-pressed={dirFilter === f.id}
                onClick={() => setDirFilter(f.id)}
              >
                {f.label}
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
              placeholder="프로젝트명, 기술 태그 검색…"
              aria-label="프로젝트 검색"
            />
          </label>
        </div>

        {filteredDirectory.length > 0 ? (
          <div className="directory-grid">
            {filteredDirectory.map((item) => (
              <article key={item.id} className="directory-card">
                {item.image ? (
                  <div className="directory-card-thumb">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={400}
                      height={225}
                      loading="lazy"
                    />
                  </div>
                ) : null}

                <div className="directory-card-meta">
                  <span translate="no">{item.index}</span>
                  <span className="chip">{item.categoryLabel}</span>
                </div>

                <div>
                  <h3>
                    <Link to={item.route}>{item.title}</Link>
                  </h3>
                  <p style={{ marginTop: 4, fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {item.kicker}
                  </p>
                </div>

                <p>{item.description}</p>

                <div className="inspector-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="chip" translate="no">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="directory-card-foot">
                  <Link to={item.route} className="btn-ghost" style={{ paddingLeft: 0 }}>
                    상세 기록 열기
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="panel-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
            <p style={{ margin: '0 0 12px', fontWeight: 600 }}>조건에 맞는 프로젝트가 없습니다.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setDirFilter('all');
                setSearchInput('');
                setSearchQuery('');
              }}
            >
              필터 초기화
            </button>
          </div>
        )}
      </RevealSection>

      {/* SECTION 05: EDUCATION & ACHIEVEMENTS */}
      <RevealSection id="credentials" className="section-wrap section-divider" labelledBy="credentials-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              05 · CREDENTIALS
            </span>
            <h2 id="credentials-heading" className="section-title">
              학력 · 이력 · 자격 및 수상
            </h2>
          </div>
        </div>

        <div className="credentials-grid">
          <div className="panel-card">
            <h3 className="panel-card-title">학력 및 주요 이력</h3>
            <ol className="timeline-list">
              {EDUCATION_TIMELINE.map((item) => (
                <li key={item.title} className="timeline-item">
                  <div>
                    <div className="timeline-period">{item.period}</div>
                    <span className="chip" style={{ marginTop: 6 }}>
                      {item.badge}
                    </span>
                  </div>
                  <div className="timeline-body">
                    <h4>{item.title}</h4>
                    <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.subtitle}</p>
                    <p>{item.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="panel-card">
            <h3 className="panel-card-title">자격 · 수상 · 교내 활동</h3>
            <ul className="achievement-list">
              {ACHIEVEMENTS.map((ach) => (
                <li key={ach.text} className="achievement-row">
                  <span className="achievement-kind">{ach.kind}</span>
                  <span>
                    {'route' in ach && ach.route ? (
                      <Link to={ach.route} style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
                        {ach.text}
                      </Link>
                    ) : (
                      ach.text
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 06: CONTACT CTA */}
      <RevealSection id="contact" className="section-wrap section-wrap-tight" labelledBy="contact-heading">
        <div className="cta-band">
          <div>
            <h2 id="contact-heading">함께 안정적인 게임 클라이언트를 만들 팀을 찾고 있습니다</h2>
            <p>
              포트폴리오 자료, 소스 코드, 취업 활동 증빙은 아래 채널에서 바로 확인하실 수 있습니다.
            </p>
          </div>
          <div className="cta-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => copyEmail(PORTFOLIO_EMAIL)}
            >
              <CopyIcon size={16} />
              <span>{PORTFOLIO_EMAIL} 복사</span>
            </button>
            <a
              href={PORTFOLIO_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>GitHub 저장소</span>
              <ExternalIcon size={15} />
            </a>
          </div>
        </div>
      </RevealSection>
    </>
  );
}

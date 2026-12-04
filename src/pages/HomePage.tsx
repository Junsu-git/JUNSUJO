import { startTransition, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HeroInspector } from '../components/HeroInspector';
import {
  ActivityIcon,
  AwardIcon,
  CopyIcon,
  DatabaseIcon,
  ExternalIcon,
  LayersIcon,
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
  PORTFOLIO_EMAIL,
  PORTFOLIO_GITHUB,
  PROOF_STATS
} from '../data/portfolioData';
import { useCopyEmail } from '../hooks/useCopyEmail';

type DirectoryFilter = 'all' | 'dev' | 'design' | 'data' | 'coursework';

const DIRECTORY_FILTERS: { id: DirectoryFilter; label: string }[] = [
  { id: 'all', label: '전체 (11)' },
  { id: 'dev', label: '개발 구현' },
  { id: 'design', label: '기획 · UX' },
  { id: 'data', label: '데이터 · QA' },
  { id: 'coursework', label: '과제 컬렉션' }
];

const PROOF_ICONS = [LayersIcon, AwardIcon, ActivityIcon, DatabaseIcon] as const;

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [dirFilter, setDirFilter] = useState<DirectoryFilter>('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { copyEmail } = useCopyEmail();

  useEffect(() => {
    document.title = '조준수 | 게임 클라이언트 개발 포트폴리오';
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
      {/* 1. HERO SPLIT: Positioning + Interactive Architecture Inspector */}
      <section className="hero-band" aria-labelledby="hero-heading">
        <div className="hero-inner">
          <div>
            <div className="hero-status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>유한대 게임콘텐츠전공 3학년 · 2027 졸업예정</span>
            </div>

            <h1 id="hero-heading" className="hero-headline">
              규칙과 흐름을
              <br />
              안정적인 구조로 구현합니다
            </h1>

            <p className="hero-subcopy">
              <span translate="no">Unity</span>와 <span translate="no">C#</span> 기반의 클라이언트 구조 분리,{' '}
              <span translate="no">.NET TCP</span> 서버 동기화, 그리고 4계층 플레이 로그와{' '}
              <span translate="no">SQL</span> 데이터로 팀 협업의 기준을 세우는 개발자 조준수입니다.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection('featured-projects')}
              >
                대표 프로젝트 보기
              </button>
              <Link to="/career" className="btn-secondary">
                취업 활동 아카이브
              </Link>
              <Link to="/game-experience" className="btn-ghost">
                게임 플레이 39종
              </Link>
            </div>

            <div className="hero-meta-strip" aria-label="핵심 요약 지표">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="hero-meta-item">
                  <strong className="tabular">{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <HeroInspector />
        </div>
      </section>

      {/* 2. PROOF BAR */}
      <section className="proof-band" aria-label="검증 지표 요약">
        <div className="proof-grid">
          {PROOF_STATS.map((stat, idx) => {
            const IconComp = PROOF_ICONS[idx % PROOF_ICONS.length];
            return (
              <div key={stat.label} className="proof-cell">
                <div className="proof-icon">
                  <IconComp size={18} />
                </div>
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CORE ENGINEERING PILLARS (BENTO) */}
      <section className="section-wrap" id="skills" aria-labelledby="skills-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              01 · ENGINEERING CAPABILITIES
            </span>
            <h2 id="skills-heading" className="section-title">
              보유 기술과 구현 근거
            </h2>
            <p className="section-desc">
              단순 기능 구현에 그치지 않고 계층 분리, 비동기 잠금 제어, 서버 권위 판정, 로그 스키마까지 검증했습니다.
            </p>
          </div>
          <Link to="/projects/sub-11-coursework" className="btn-secondary">
            수업 과제 11종 보기
          </Link>
        </div>

        <div className="bento-grid">
          <article className="bento-card bento-span-7">
            <div className="bento-card-head">
              <h3>역량별 프로젝트 증거 분포</h3>
              <span className="chip" translate="no">
                14 projects
              </span>
            </div>
            <div className="bar-meter-list">
              {COMPETENCY_BARS.map((bar) => (
                <div key={bar.label} className="bar-meter-row">
                  <span className="bar-meter-label" translate="no">
                    {bar.label}
                  </span>
                  <div className="bar-meter-track" aria-hidden="true">
                    <div className="bar-meter-fill" style={{ width: `${bar.pct}%` }} />
                  </div>
                  <span className="bar-meter-val">{bar.count}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="bento-card bento-span-5">
            <div>
              <div className="bento-card-head">
                <h3>포트폴리오 구성</h3>
                <span className="chip chip-accent" translate="no">
                  Total 15
                </span>
              </div>
              <ul className="bento-list">
                <li>대표 구현 프로젝트 4건 (클라이언트 · TCP 서버 · 시스템)</li>
                <li>개발 · UX 기획 · 데이터 분석 10건 (리드/팀장 8건)</li>
                <li>전공 수업 과제 11종 (Java 람다 · TOP50 · BM · 웹 게임)</li>
                <li>2026 취업 활동 27건 및 게임 플레이 정량 이력 39종</li>
              </ul>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/career" className="btn-secondary" style={{ minHeight: 38, fontSize: '0.84rem' }}>
                활동 내역 27건
              </Link>
              <Link to="/game-experience" className="btn-secondary" style={{ minHeight: 38, fontSize: '0.84rem' }}>
                플레이 39종
              </Link>
            </div>
          </article>

          {CAPABILITY_PILLARS.map((pillar) => (
            <article key={pillar.id} className="bento-card bento-span-6">
              <div>
                <div className="bento-card-head">
                  <h3 translate="no">{pillar.title}</h3>
                  <span className="chip" translate="no">
                    {pillar.badge}
                  </span>
                </div>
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
      </section>

      {/* 4. FEATURED PROJECTS (2x2 SAAS SHOWCASE) */}
      <section className="section-wrap section-divider" id="featured-projects" aria-labelledby="featured-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              02 · FEATURED SYSTEMS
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
      </section>

      {/* 5. OTHER PROJECTS & COURSEWORK DIRECTORY */}
      <section className="section-wrap section-divider" id="other-projects" aria-labelledby="other-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              03 · FULL ARCHIVE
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
      </section>

      {/* 6. EDUCATION & ACHIEVEMENTS */}
      <section className="section-wrap section-divider" id="credentials" aria-labelledby="credentials-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              04 · CREDENTIALS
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
      </section>

      {/* 7. BOTTOM CONVERSION CTA */}
      <section className="section-wrap section-wrap-tight" id="contact" aria-labelledby="contact-heading">
        <div className="cta-band">
          <div>
            <h2 id="contact-heading">함께 안정적인 게임 구조를 만들 팀을 찾고 있습니다</h2>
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
      </section>
    </>
  );
}

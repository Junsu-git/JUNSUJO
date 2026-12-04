import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons';
import { PROJECT_LOADERS, type ProjectPageData } from '../data/pageLoaders';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<ProjectPageData | null>(null);
  const [error, setError] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(false);
    setSlideIdx(0);

    const loader = PROJECT_LOADERS[slug];
    if (!loader) {
      setError(true);
      return;
    }

    loader()
      .then((mod) => {
        if (cancelled) return;
        setData(mod.default);
        document.title = mod.default.title;
        if (mod.default.toc.length > 0) {
          setActiveSection(mod.default.toc[0].id);
        }
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!data) return;
    const section = searchParams.get('section');
    if (section) {
      requestAnimationFrame(() => {
        const target = document.getElementById(section);
        if (target) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    }
  }, [data, searchParams]);

  useEffect(() => {
    if (!data || data.toc.length === 0 || !('IntersectionObserver' in window)) return;
    const elements = data.toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .toSorted((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -60% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [data]);

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setActiveSection(id);
  };

  if (error) {
    return (
      <div className="section-wrap" style={{ textAlign: 'center' }}>
        <h1>프로젝트를 찾을 수 없습니다</h1>
        <p className="section-desc" style={{ margin: '12px auto 20px' }}>
          요청하신 프로젝트 경로({slug})가 존재하지 않습니다.
        </p>
        <Link to="/" className="btn-primary">
          포트폴리오로 돌아가기
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="section-wrap" role="status" aria-live="polite">
        <p style={{ color: 'var(--text-muted)' }}>프로젝트 문서를 불러오는 중…</p>
      </div>
    );
  }

  const gallery = data.overview?.gallery ?? [];
  const activeSlide = gallery.length > 0 ? gallery[slideIdx % gallery.length] : null;

  return (
    <div className="detail-shell">
      <aside className="detail-toc-aside" aria-label="페이지 목차">
        <div className="detail-toc-title" translate="no">
          ON THIS PAGE
        </div>
        <nav className="detail-toc-list" aria-label="상세 섹션 이동">
          {data.toc.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`detail-toc-btn${activeSection === item.id ? ' is-active' : ''}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={() => jumpToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
          <Link to="/?section=featured-projects" className="btn-ghost" style={{ paddingLeft: 0, fontSize: '0.82rem' }}>
            전체 프로젝트 목록
          </Link>
        </div>
      </aside>

      <div className="detail-main">
        <nav className="detail-breadcrumb" aria-label="현재 위치">
          <Link to="/">포트폴리오</Link>
          <span aria-hidden="true">/</span>
          <Link to="/?section=featured-projects">프로젝트</Link>
          <span aria-hidden="true">/</span>
          <span>{data.heading}</span>
        </nav>

        <header className="detail-page-heading">
          {data.eyebrow ? (
            <span className="eyebrow" translate="no">
              {data.eyebrow}
            </span>
          ) : null}
          <h1>{data.heading}</h1>
          {data.subtitle ? <p className="detail-sub-title">{data.subtitle}</p> : null}
        </header>

        {data.overview ? (
          <section className="steam-showcase-card" id="overview" aria-label="프로젝트 쇼케이스">
            <div className="steam-header-bar">
              <div className="steam-title-group">
                <div className="steam-app-icon">
                  {data.overview.iconSrc ? (
                    <img src={data.overview.iconSrc} alt={data.overview.iconAlt ?? data.heading} width={48} height={48} />
                  ) : (
                    <span>{data.overview.iconText ?? 'PRJ'}</span>
                  )}
                </div>
                <div className="steam-title-copy">
                  <h2>{data.overview.cardTitle}</h2>
                  <p>{data.overview.cardSubtitle}</p>
                </div>
              </div>
              <span className="detail-section-badge" translate="no">
                {data.overview.badge}
              </span>
            </div>

            <div className="steam-showcase-grid">
              <div className="steam-gallery">
                <div className="steam-stage">
                  {activeSlide ? (
                    <>
                      <img src={activeSlide.src} alt={activeSlide.alt} width={640} height={360} />
                      {gallery.length > 1 ? (
                        <>
                          <button
                            type="button"
                            className="steam-nav-btn"
                            data-steam-prev
                            aria-label="이전 이미지"
                            onClick={() => setSlideIdx((prev) => (prev - 1 + gallery.length) % gallery.length)}
                          >
                            <ChevronLeftIcon size={18} />
                          </button>
                          <button
                            type="button"
                            className="steam-nav-btn"
                            data-steam-next
                            aria-label="다음 이미지"
                            onClick={() => setSlideIdx((prev) => (prev + 1) % gallery.length)}
                          >
                            <ChevronRightIcon size={18} />
                          </button>
                        </>
                      ) : null}
                    </>
                  ) : (
                    <div className="steam-stage-empty">
                      <strong>아키텍처 중심 기록</strong>
                      <span>아래 핵심 기능 다이어그램과 코드 설계에서 구현 세부사항을 확인할 수 있습니다.</span>
                    </div>
                  )}
                </div>

                <div className="steam-caption-bar">
                  <span>{activeSlide ? activeSlide.caption : '미디어 추가 예정'}</span>
                  <span className="tabular">{gallery.length > 0 ? `${slideIdx + 1} / ${gallery.length}` : '0 / 0'}</span>
                </div>

                {gallery.length > 1 ? (
                  <div className="steam-thumbs" aria-label="이미지 썸네일">
                    {gallery.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        className="steam-thumb"
                        aria-pressed={idx === slideIdx}
                        aria-label={item.alt}
                        onClick={() => setSlideIdx(idx)}
                      >
                        <img src={item.src} alt={item.alt} width={96} height={60} loading="lazy" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="steam-meta-panel">
                {data.overview.meta.map((block) => (
                  <div key={block.label} className="steam-meta-block">
                    <span className="steam-meta-label">{block.label}</span>
                    {block.chips ? (
                      <div className="steam-genre-chips">
                        {block.chips.map((c) => (
                          <span key={c} className="steam-genre-chip" translate="no">
                            {c}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="steam-meta-text">{block.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <div
          ref={bodyRef}
          className="detail-html-body editorial-body"
          dangerouslySetInnerHTML={{ __html: data.bodyHtml }}
        />
      </div>
    </div>
  );
}

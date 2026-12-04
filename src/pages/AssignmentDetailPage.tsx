import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ASSIGNMENT_CSS_LOADERS,
  ASSIGNMENT_LOADERS,
  type AssignmentPageData
} from '../data/pageLoaders';
import { attachAssignmentInteractions, revealSectionTarget } from '../utils/assignmentController';

export default function AssignmentDetailPage() {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<AssignmentPageData | null>(null);
  const [error, setError] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(false);

    const loader = ASSIGNMENT_LOADERS[slug];
    if (!loader) {
      setError(true);
      return;
    }

    loader()
      .then(async (mod) => {
        if (cancelled) return;
        const pageData = mod.default;
        if (pageData.pageCss && ASSIGNMENT_CSS_LOADERS[pageData.pageCss]) {
          await ASSIGNMENT_CSS_LOADERS[pageData.pageCss]();
        }
        if (cancelled) return;
        setData(pageData);
        document.title = pageData.title;
        if (pageData.toc.length > 0) {
          setActiveSection(pageData.toc[0].id);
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
    if (!data || !bodyRef.current) return;
    const cleanup = attachAssignmentInteractions(bodyRef.current, slug);

    const section = searchParams.get('section');
    if (section) {
      requestAnimationFrame(() => {
        const target = document.getElementById(section);
        if (target && bodyRef.current) {
          revealSectionTarget(bodyRef.current, target);
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    }

    return cleanup;
  }, [data, slug, searchParams]);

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
    if (!el || !bodyRef.current) return;
    revealSectionTarget(bodyRef.current, el);
    requestAnimationFrame(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      setActiveSection(id);
    });
  };

  if (error) {
    return (
      <div className="section-wrap" style={{ textAlign: 'center' }}>
        <h1>과제 문서를 찾을 수 없습니다</h1>
        <p className="section-desc" style={{ margin: '12px auto 20px' }}>
          요청하신 과제 경로({slug})가 존재하지 않습니다.
        </p>
        <Link to="/projects/sub-11-coursework" className="btn-primary">
          수업 과제 컬렉션으로 돌아가기
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="section-wrap" role="status" aria-live="polite">
        <p style={{ color: 'var(--text-muted)' }}>과제 문서를 불러오는 중…</p>
      </div>
    );
  }

  return (
    <div className="detail-shell">
      <aside className="detail-toc-aside" aria-label="페이지 목차">
        <div className="detail-toc-title" translate="no">
          ON THIS PAGE
        </div>
        <nav className="detail-toc-list" aria-label="과제 목차">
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
          <Link to="/projects/sub-11-coursework" className="btn-ghost" style={{ paddingLeft: 0, fontSize: '0.82rem' }}>
            과제 컬렉션 11종
          </Link>
        </div>
      </aside>

      <div className="detail-main">
        <nav className="detail-breadcrumb" aria-label="현재 위치">
          <Link to="/">포트폴리오</Link>
          <span aria-hidden="true">/</span>
          <Link to="/projects/sub-11-coursework">과제 컬렉션</Link>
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

        <div
          ref={bodyRef}
          className="detail-html-body editorial-body assignment-scope"
          dangerouslySetInnerHTML={{ __html: data.bodyHtml }}
        />
      </div>
    </div>
  );
}

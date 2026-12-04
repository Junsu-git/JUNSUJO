import { startTransition, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AwardIcon,
  BookIcon,
  BriefcaseIcon,
  CloseIcon,
  CompassIcon,
  ExternalIcon,
  LayersIcon,
  SearchIcon,
  WheelIcon
} from '../components/Icons';
import {
  CAREER_CATEGORIES,
  CAREER_CATEGORY_MAP,
  CAREER_EVENTS,
  CAREER_GROUP_MAP,
  CAREER_GROUPS,
  CAREER_MONTHLY,
  type CareerCategoryId,
  type CareerEvent,
  type CareerGroup,
  buildCareerCsv
} from '../data/careerData';

type ViewMode = 'timeline' | 'groups';

type ModalState =
  | { type: 'criteria' }
  | { type: 'event'; event: CareerEvent; imgIdx: number }
  | { type: 'group'; group: CareerGroup; openIds: Set<string>; expandAll: boolean };

const TOTAL_RECORDED = CAREER_EVENTS.filter((e) => e.status === 'recorded').length;
const TOTAL_AWARDS = CAREER_EVENTS.filter((e) => e.kind === 'award' || e.kind === 'selection').length;
const TOTAL_ASSIGNMENTS = CAREER_EVENTS.filter((e) => e.kind === 'assignment').length;
const MONTH_ORDER = ['2026-12', '2026-11', '2026-10', '2026-09', '2026-08'] as const;

function CategoryGlyph({ category }: { category: CareerCategoryId }) {
  switch (category) {
    case 'project':
      return <LayersIcon size={17} />;
    case 'competition':
      return <AwardIcon size={17} />;
    case 'education':
      return <BookIcon size={17} />;
    case 'career':
      return <BriefcaseIcon size={17} />;
    case 'exploration':
      return <CompassIcon size={17} />;
    case 'life':
      return <WheelIcon size={17} />;
  }
}

function formatShortDate(date: string) {
  return date.slice(5).replace('-', '.');
}

export default function CareerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('cat') as CareerCategoryId | 'all') || 'all';
  const initialMonth = searchParams.get('month') || 'all';
  const initialView = (searchParams.get('view') as ViewMode) || 'timeline';

  const [categoryFilter, setCategoryFilter] = useState<CareerCategoryId | 'all'>(initialCat);
  const [monthFilter, setMonthFilter] = useState<string>(initialMonth);
  const [viewMode, setViewMode] = useState<ViewMode>(initialView);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [modal, setModal] = useState<ModalState | null>(null);

  useEffect(() => {
    document.title = '취업 활동 | 조준수 포트폴리오';
  }, []);

  useEffect(() => {
    const next = new URLSearchParams();
    if (categoryFilter !== 'all') next.set('cat', categoryFilter);
    if (monthFilter !== 'all') next.set('month', monthFilter);
    if (viewMode !== 'timeline') next.set('view', viewMode);
    setSearchParams(next, { replace: true });
  }, [categoryFilter, monthFilter, viewMode, setSearchParams]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modal]);

  const q = searchQuery.trim().toLocaleLowerCase('ko');
  const filteredEvents = CAREER_EVENTS.filter((ev) => {
    const grp = CAREER_GROUP_MAP.get(ev.group);
    if (categoryFilter !== 'all' && grp?.category !== categoryFilter) return false;
    if (monthFilter !== 'all' && !ev.date.startsWith(monthFilter)) return false;
    if (!q) return true;
    const hay = `${grp?.name ?? ''} ${grp?.fullName ?? ''} ${grp?.aliases ?? ''} ${ev.title} ${ev.note ?? ''} ${ev.detail}`.toLocaleLowerCase('ko');
    return hay.includes(q);
  });

  const filteredGroups = CAREER_GROUPS.filter((grp) => {
    if (categoryFilter !== 'all' && grp.category !== categoryFilter) return false;
    if (monthFilter !== 'all') {
      const hasMonth = CAREER_EVENTS.some((ev) => ev.group === grp.id && ev.date.startsWith(monthFilter));
      if (!hasMonth) return false;
    }
    if (!q) return true;
    const hay = `${grp.name} ${grp.fullName ?? ''} ${grp.aliases ?? ''} ${grp.note} ${grp.context ?? ''}`.toLocaleLowerCase('ko');
    return hay.includes(q);
  });

  const maxMonthCount = Math.max(...CAREER_MONTHLY.map((m) => m.count), 1);

  const openEventModal = (ev: CareerEvent) => {
    setModal({ type: 'event', event: ev, imgIdx: 0 });
  };

  const openGroupModal = (group: CareerGroup) => {
    setModal({ type: 'group', group, openIds: new Set<string>(), expandAll: false });
  };

  const jumpToRecords = (filterName?: string) => {
    if (filterName) {
      setCategoryFilter('all');
      setMonthFilter('all');
      setSearchInput(filterName);
      setSearchQuery(filterName);
    }
    setModal(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('records');
      el?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  };

  const downloadCsv = () => {
    const csv = '\uFEFF' + buildCareerCsv(filteredEvents);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'junsu-career-records-2026.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const activeGroupCount = new Set(filteredEvents.map((e) => e.group)).size;

  return (
    <>
      <section className="hero-band" aria-labelledby="career-title">
        <div className="section-wrap section-wrap-tight">
          <div className="section-head" style={{ marginBottom: 24 }}>
            <div>
              <span className="section-kicker" translate="no">
                2026 · CAREER ACTIVITY ARCHIVE
              </span>
              <h1 id="career-title" className="hero-headline" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.55rem)' }}>
                경험을 쌓고, 다음을 준비하다
              </h1>
              <p className="section-desc" style={{ marginInline: 0 }}>
                2026년 8월 ~ 12월 동안 진행한 프로젝트, 직무부트캠프, 경진대회 및 채용 지원 기록과 증빙 자료입니다.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setModal({ type: 'criteria' })}
              >
                집계 기준 보기
              </button>
              <button type="button" className="btn-primary" onClick={downloadCsv}>
                CSV 기록 내려받기
              </button>
            </div>
          </div>

          <div className="kpi-strip-4" aria-label="취업 활동 핵심 지표">
            <div className="kpi-box">
              <span className="kpi-box-label">일정 기록</span>
              <strong className="kpi-box-val">{TOTAL_RECORDED}건</strong>
              <p className="kpi-box-sub">{CAREER_GROUPS.length}개 활동 묶음</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">업무 진행</span>
              <strong className="kpi-box-val">{TOTAL_ASSIGNMENTS}건</strong>
              <p className="kpi-box-sub">Comento 1~4차 과제 완수</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">수상 · 우수 선정</span>
              <strong className="kpi-box-val">{TOTAL_AWARDS}건</strong>
              <p className="kpi-box-sub">모의입사 장려상 · 캡스톤 선발</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">관측 기간</span>
              <strong className="kpi-box-val" style={{ fontSize: '1.35rem', paddingTop: 6 }}>
                08.24 — 12.06
              </strong>
              <p className="kpi-box-sub">증빙 이미지·PDF 연결</p>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW CHARTS */}
      <section className="section-wrap section-wrap-tight" aria-labelledby="career-overview-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              01 · OVERVIEW
            </span>
            <h2 id="career-overview-heading" className="section-title">
              월별 · 유형별 활동 흐름
            </h2>
            <p className="section-desc">막대 또는 유형을 클릭하면 아래 전체 기록으로 이동해 필터링됩니다.</p>
          </div>
        </div>

        <div className="two-col-grid">
          <article className="panel-card">
            <div className="bento-card-head" style={{ marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>월별 일정</h3>
              <span className="chip">클릭해 월 필터</span>
            </div>
            <div className="monthly-bars" role="group" aria-label="월별 활동 막대 그래프">
              {CAREER_MONTHLY.map((m) => {
                const pressed = monthFilter === m.id;
                const heightPct = Math.max(16, Math.round((m.count / maxMonthCount) * 100));
                return (
                  <button
                    key={m.id}
                    type="button"
                    className="monthly-col"
                    aria-pressed={pressed}
                    aria-label={`${m.label} ${m.count}건 필터`}
                    onClick={() => {
                      setMonthFilter(pressed ? 'all' : m.id);
                      jumpToRecords();
                    }}
                  >
                    <span className="monthly-col-count">{m.count}</span>
                    <div className="monthly-bar-fill" style={{ height: `${heightPct}%` }} />
                    <span className="monthly-col-label">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </article>

          <article className="panel-card">
            <div className="bento-card-head" style={{ marginBottom: 14 }}>
              <h3 style={{ margin: 0 }}>어떤 경험을 쌓았을까</h3>
              <span className="chip">{CAREER_GROUPS.length}개 활동 기준</span>
            </div>
            <div className="bar-meter-list">
              {CAREER_CATEGORIES.map((cat) => {
                const count = CAREER_GROUPS.filter((g) => g.category === cat.id).length;
                const pct = Math.round((count / CAREER_GROUPS.length) * 100);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className="bar-meter-row"
                    style={{
                      border: 0,
                      background: categoryFilter === cat.id ? 'var(--accent-primary-soft)' : 'transparent',
                      padding: '6px 8px',
                      borderRadius: 8,
                      textAlign: 'left',
                      width: '100%'
                    }}
                    aria-pressed={categoryFilter === cat.id}
                    onClick={() => {
                      setCategoryFilter(categoryFilter === cat.id ? 'all' : cat.id);
                      jumpToRecords();
                    }}
                  >
                    <span className="bar-meter-label">{cat.label}</span>
                    <span className="bar-meter-track" aria-hidden="true">
                      <span className="bar-meter-fill" style={{ width: `${pct}%`, background: cat.color }} />
                    </span>
                    <span className="bar-meter-val">{count}건</span>
                  </button>
                );
              })}
            </div>
          </article>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="section-wrap section-wrap-tight section-divider" aria-labelledby="career-milestones-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              02 · MILESTONES
            </span>
            <h2 id="career-milestones-heading" className="section-title">
              과정이 남긴 이정표
            </h2>
          </div>
        </div>

        <div className="three-col-grid">
          <article className="bento-card">
            <div>
              <div className="bento-card-head">
                <span className="chip chip-amber" translate="no">
                  COMPETITION
                </span>
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  10.13
                </span>
              </div>
              <h3 style={{ margin: '12px 0 6px' }}>모의 입사 경진대회 · 장려상</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                신청 → 서류 합격 → 5인 1조 면접 → 장려상 수상 및 피드백 수령
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const grp = CAREER_GROUP_MAP.get('mock');
                if (grp) openGroupModal(grp);
              }}
            >
              네 단계 살펴보기
            </button>
          </article>

          <article className="bento-card">
            <div>
              <div className="bento-card-head">
                <span className="chip chip-accent" translate="no">
                  TEAM PROJECT
                </span>
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  12.06
                </span>
              </div>
              <h3 style={{ margin: '12px 0 6px' }}>Bid &amp; Defence · 우수작품</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                06월 구상 → 08월 팀 착수 → 10월 우수작품 선정 → 12월 멀티플레이 완성
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const grp = CAREER_GROUP_MAP.get('capstone');
                if (grp) openGroupModal(grp);
              }}
            >
              프로젝트 흐름 보기
            </button>
          </article>

          <article className="bento-card">
            <div>
              <div className="bento-card-head">
                <span className="chip chip-emerald" translate="no">
                  JOB BOOTCAMP
                </span>
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  11.29
                </span>
              </div>
              <h3 style={{ margin: '12px 0 6px' }}>Comento 직무부트캠프 · 수료</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                선발 → SQL·ERD·인덱스 튜닝 업무 4건 제출 → 라이브 발표 → 최종 수료
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const grp = CAREER_GROUP_MAP.get('comento');
                if (grp) openGroupModal(grp);
              }}
            >
              직무 경험 살펴보기
            </button>
          </article>
        </div>
      </section>

      {/* FILTERABLE ARCHIVE LOG (COMPACT ROW DESIGN + GROUP CARD VIEW) */}
      <section id="records" className="section-wrap section-divider" aria-labelledby="career-log-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              03 · ACTIVITY LOG
            </span>
            <h2 id="career-log-heading" className="section-title">
              활동을 펼쳐보다
            </h2>
          </div>

          <div className="pill-group" role="group" aria-label="기록 보기 방식">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={viewMode === 'timeline'}
              onClick={() => setViewMode('timeline')}
            >
              타임라인
            </button>
            <button
              type="button"
              className="filter-pill"
              aria-pressed={viewMode === 'groups'}
              onClick={() => setViewMode('groups')}
            >
              활동 카드
            </button>
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: 20 }}>
          <div className="filter-toolbar" style={{ marginBottom: 14 }}>
            <label className="search-field" style={{ flex: '1 1 260px' }}>
              <SearchIcon size={16} />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  const next = e.target.value;
                  setSearchInput(next);
                  startTransition(() => setSearchQuery(next));
                }}
                placeholder="활동 이름 검색…"
                aria-label="활동 이름 검색"
              />
            </label>

            <button
              type="button"
              className="btn-secondary"
              style={{ minHeight: 38, fontSize: '0.84rem' }}
              onClick={() => {
                setCategoryFilter('all');
                setMonthFilter('all');
                setSearchInput('');
                setSearchQuery('');
              }}
            >
              초기화 ↺
            </button>
          </div>

          <div className="pill-group" role="group" aria-label="활동 유형 필터" style={{ marginBottom: 10 }}>
            <button
              type="button"
              className="filter-pill"
              aria-pressed={categoryFilter === 'all'}
              onClick={() => setCategoryFilter('all')}
            >
              전체
            </button>
            {CAREER_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="filter-pill"
                aria-pressed={categoryFilter === cat.id}
                onClick={() => setCategoryFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pill-group" role="group" aria-label="월 필터">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={monthFilter === 'all'}
              onClick={() => setMonthFilter('all')}
            >
              모든 달
            </button>
            {CAREER_MONTHLY.map((m) => (
              <button
                key={m.id}
                type="button"
                className="filter-pill"
                aria-pressed={monthFilter === m.id}
                onClick={() => setMonthFilter(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <p role="status" aria-live="polite" style={{ margin: 0, fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            일정 {filteredEvents.length}건 · 활동 {activeGroupCount}개
          </p>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            항목을 클릭하면 증빙과 모아보기를 확인할 수 있습니다
          </span>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="panel-card" style={{ textAlign: 'center', padding: 44 }}>
            <h3 style={{ margin: '0 0 8px' }}>맞는 기록이 없어요.</h3>
            <p style={{ margin: '0 0 16px', color: 'var(--text-muted)' }}>다른 조건으로 살펴보세요.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setCategoryFilter('all');
                setMonthFilter('all');
                setSearchInput('');
                setSearchQuery('');
              }}
            >
              전체 기록 보기
            </button>
          </div>
        ) : viewMode === 'timeline' ? (
          <div className="career-month-stack">
            {MONTH_ORDER.map((monthId) => {
              const entries = filteredEvents
                .filter((ev) => ev.date.startsWith(monthId))
                .toSorted((a, b) => b.date.localeCompare(a.date));
              if (entries.length === 0) return null;
              const monthLabel = `${Number(monthId.slice(5))}월`;
              return (
                <section key={monthId} className="log-month" aria-label={`${monthLabel} 기록`}>
                  <div className="log-month-header">
                    <h3>{monthLabel}</h3>
                    <span translate="no">{entries.length} RECORDS</span>
                  </div>
                  <div className="log-list">
                    {entries.map((ev) => {
                      const grp = CAREER_GROUP_MAP.get(ev.group);
                      const catId = grp?.category ?? 'project';
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          className="log-row"
                          aria-label={`${ev.title} · ${grp?.name ?? ev.group} (${formatShortDate(ev.date)})`}
                          onClick={() => openEventModal(ev)}
                        >
                          <time dateTime={ev.date}>{formatShortDate(ev.date)}</time>
                          <span className={`activity-icon ${catId}`} aria-hidden="true">
                            <CategoryGlyph category={catId} />
                          </span>
                          <span className="log-copy">
                            <strong>{ev.title}</strong>
                            <small>
                              {grp?.name ?? ev.group}
                              {ev.approximate ? ' · 날짜 추정' : ''}
                            </small>
                          </span>
                          <span className="log-row-right">
                            {ev.kind === 'award' ? (
                              <span className="event-status award">장려상</span>
                            ) : ev.images.length > 0 ? (
                              <span className="event-status evidence">증빙 {ev.images.length}</span>
                            ) : null}
                            <span className="row-arrow" aria-hidden="true">
                              ↗
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="directory-grid">
            {filteredGroups.map((grp) => {
              const cat = CAREER_CATEGORY_MAP.get(grp.category);
              const entries = filteredEvents.filter((e) => e.group === grp.id);
              const firstDate = entries[0]?.date;
              const lastDate = entries.at(-1)?.date;
              return (
                <button
                  key={grp.id}
                  type="button"
                  className="directory-card"
                  style={{ textAlign: 'left', width: '100%' }}
                  onClick={() => openGroupModal(grp)}
                >
                  <div className="directory-card-meta" style={{ width: '100%' }}>
                    <span className={`activity-icon ${grp.category}`} aria-hidden="true">
                      <CategoryGlyph category={grp.category} />
                    </span>
                    <span className="chip">{cat?.label ?? grp.category}</span>
                  </div>
                  <h3>{grp.name}</h3>
                  <p>{grp.note}</p>
                  <div className="directory-card-foot" style={{ width: '100%' }}>
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {firstDate ? formatShortDate(firstDate) : ''}
                      {entries.length > 1 && lastDate ? ` — ${formatShortDate(lastDate)}` : ''}
                    </span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                      {entries.length}건 ↗
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* MODALS: CRITERIA / EVENT 2-COL / GROUP TIMELINE + 모아보기 */}
      {modal ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className={`modal-panel${modal.type === 'event' ? ' modal-panel-wide' : ''}`}>
            {modal.type === 'criteria' ? (
              <>
                <div className="modal-head">
                  <div>
                    <h2 id="career-modal-title" style={{ margin: 0, fontSize: '1.22rem' }}>
                      집계 및 증빙 기준
                    </h2>
                    <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      2026.08.24 ~ 2026.12.06 기록 기준
                    </p>
                  </div>
                  <button type="button" className="modal-close-btn" aria-label="모달 닫기" onClick={() => setModal(null)}>
                    <CloseIcon size={18} />
                  </button>
                </div>
                <ul className="bento-list">
                  <li>총 27개 일정 기록과 12개 활동 묶음을 프로그램·결과물 단위로 구분합니다.</li>
                  <li>접속만 보관한 세션(팀 소다 인터뷰 접속)은 학습 성과로 과대 집계하지 않습니다.</li>
                  <li>각 행을 클릭하면 증빙 이미지·PDF를 확인하거나 활동 전체 모아보기로 전환할 수 있습니다.</li>
                </ul>
              </>
            ) : modal.type === 'event' ? (
              (() => {
                const ev = modal.event;
                const grp = CAREER_GROUP_MAP.get(ev.group);
                const cat = grp ? CAREER_CATEGORY_MAP.get(grp.category) : undefined;
                const imgs = ev.images;
                const activeImg = imgs[modal.imgIdx];
                const pdfUrl = activeImg?.pdf ?? imgs.find((i) => i.pdf)?.pdf;
                const projectRoute = ev.route ?? grp?.route;
                const projectLabel = ev.linkLabel ?? grp?.linkLabel ?? '프로젝트 보기';

                return (
                  <>
                    <div className="modal-head">
                      <div>
                        <span className="event-info-label">
                          {cat?.label ?? ''} · 행동 상세
                        </span>
                        <h2 id="career-modal-title" style={{ margin: 0, fontSize: '1.2rem' }}>
                          {grp?.name ?? ev.group} · {ev.title}
                        </h2>
                      </div>
                      <button type="button" className="modal-close-btn" aria-label="모달 닫기" onClick={() => setModal(null)}>
                        <CloseIcon size={18} />
                      </button>
                    </div>

                    <div className="event-modal-layout">
                      <div className="event-modal-media">
                        {activeImg ? (
                          <>
                            <img src={activeImg.src} alt={activeImg.alt} />
                            {activeImg.caption ? (
                              <p style={{ margin: '10px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                                {activeImg.caption}
                              </p>
                            ) : null}
                            {imgs.length > 1 ? (
                              <div className="event-modal-nav">
                                <button
                                  type="button"
                                  className="btn-secondary"
                                  style={{ minHeight: 32, padding: '0 10px', fontSize: '0.78rem' }}
                                  onClick={() =>
                                    setModal({
                                      ...modal,
                                      imgIdx: (modal.imgIdx - 1 + imgs.length) % imgs.length
                                    })
                                  }
                                >
                                  ‹ 이전
                                </button>
                                <span className="tabular">
                                  {modal.imgIdx + 1} / {imgs.length}
                                </span>
                                <button
                                  type="button"
                                  className="btn-secondary"
                                  style={{ minHeight: 32, padding: '0 10px', fontSize: '0.78rem' }}
                                  onClick={() =>
                                    setModal({
                                      ...modal,
                                      imgIdx: (modal.imgIdx + 1) % imgs.length
                                    })
                                  }
                                >
                                  다음 ›
                                </button>
                              </div>
                            ) : null}
                          </>
                        ) : (
                          <p style={{ margin: 0, textAlign: 'center', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                            이 일정에는 등록된 증빙 이미지가 없습니다.
                            <br />
                            우측 버튼으로 관련 활동 전체 기록을 확인할 수 있습니다.
                          </p>
                        )}
                      </div>

                      <div className="event-modal-side">
                        <div className="event-info-box">
                          <span className="event-info-label">기간</span>
                          <strong style={{ fontSize: '0.94rem' }}>
                            {ev.date.replaceAll('-', '.')}
                            {ev.approximate ? ' 무렵' : ''}
                            {ev.durationMinutes ? ' · 2시간 30분' : ''}
                          </strong>
                        </div>
                        <div className="event-info-box" style={{ flex: 1 }}>
                          <span className="event-info-label">내용</span>
                          <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.68, color: 'var(--text-secondary)' }}>
                            {ev.detail}
                          </p>
                          {pdfUrl ? (
                            <div style={{ marginTop: 12 }}>
                              <a
                                href={pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary"
                                style={{ minHeight: 36, padding: '0 12px', fontSize: '0.82rem' }}
                              >
                                보고서 PDF 열기 <ExternalIcon size={13} />
                              </a>
                            </div>
                          ) : null}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 }}>
                          {projectRoute ? (
                            <Link to={projectRoute} className="btn-secondary" onClick={() => setModal(null)}>
                              {projectLabel}
                            </Link>
                          ) : null}
                          {grp ? (
                            <button type="button" className="btn-primary" onClick={() => openGroupModal(grp)}>
                              관련 기록 전체 보기 ↗
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()
            ) : (
              (() => {
                const grp = modal.group;
                const cat = CAREER_CATEGORY_MAP.get(grp.category);
                const entries = CAREER_EVENTS.filter((e) => e.group === grp.id);
                const hasInline = entries.some((e) => e.images.length > 0);
                const fallbackImgs = !hasInline ? grp.images : [];

                const toggleAll = () => {
                  const nextExpand = !modal.expandAll;
                  const nextSet = new Set<string>();
                  if (nextExpand) {
                    entries.forEach((e) => {
                      if (e.images.length > 0) nextSet.add(e.id);
                    });
                    fallbackImgs.forEach((_, idx) => nextSet.add(`fb-${idx}`));
                  }
                  setModal({ ...modal, openIds: nextSet, expandAll: nextExpand });
                };

                const toggleOne = (key: string) => {
                  const nextSet = new Set(modal.openIds);
                  if (nextSet.has(key)) nextSet.delete(key);
                  else nextSet.add(key);
                  setModal({ ...modal, openIds: nextSet });
                };

                return (
                  <>
                    <div className="modal-head">
                      <div>
                        <span className="event-info-label">
                          {cat?.label ?? ''} · 전체 일정 {entries.length}건
                        </span>
                        <h2 id="career-modal-title" style={{ margin: 0, fontSize: '1.35rem' }}>
                          {grp.fullName ?? grp.name}
                        </h2>
                        <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                          {grp.note}
                        </p>
                      </div>
                      <button type="button" className="modal-close-btn" aria-label="모달 닫기" onClick={() => setModal(null)}>
                        <CloseIcon size={18} />
                      </button>
                    </div>

                    {grp.context ? (
                      <div className="event-info-box" style={{ marginBottom: 14 }}>
                        <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{grp.context}</span>
                      </div>
                    ) : null}

                    {hasInline || fallbackImgs.length > 0 ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                          활동 타임라인 &amp; 증빙
                        </span>
                        <button
                          type="button"
                          className="btn-secondary"
                          style={{ minHeight: 34, padding: '0 12px', fontSize: '0.8rem' }}
                          aria-pressed={modal.expandAll}
                          onClick={toggleAll}
                        >
                          {modal.expandAll ? '모두 접기' : '증빙 모아보기'}
                        </button>
                      </div>
                    ) : null}

                    <ol className="dialog-events">
                      {entries.map((ev) => {
                        const isOpen = modal.openIds.has(ev.id);
                        return (
                          <li key={ev.id} className="dialog-event">
                            <span className="event-point" aria-hidden="true" />
                            <div>
                              <time className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                                {ev.date.replaceAll('-', '.')}
                                {ev.approximate ? ' 무렵' : ''}
                              </time>
                              <h3 style={{ margin: '4px 0', fontSize: '0.98rem' }}>{ev.title}</h3>
                              {ev.note ? (
                                <p style={{ margin: '2px 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                                  {ev.note}
                                </p>
                              ) : null}
                              {ev.durationMinutes ? (
                                <p style={{ margin: '2px 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                                  진행 시간 · 2시간 30분
                                </p>
                              ) : null}

                              {ev.images.length > 0 ? (
                                <div className="evidence-inline-box">
                                  <button
                                    type="button"
                                    className="evidence-inline-trigger"
                                    aria-expanded={isOpen}
                                    onClick={() => toggleOne(ev.id)}
                                  >
                                    <span>증빙 자료 보기 · {ev.images.length}장</span>
                                    <span>{isOpen ? '▴' : '▾'}</span>
                                  </button>
                                  {isOpen ? (
                                    <div className="evidence-inline-body">
                                      {ev.images.map((img) => (
                                        <div key={img.src + img.caption} style={{ marginBottom: 10 }}>
                                          <img src={img.src} alt={img.alt} loading="lazy" />
                                          {img.caption ? (
                                            <p style={{ margin: '6px 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                              {img.caption}
                                            </p>
                                          ) : null}
                                          {img.pdf ? (
                                            <a
                                              href={img.pdf}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="btn-secondary"
                                              style={{ marginTop: 8, minHeight: 34, padding: '0 10px', fontSize: '0.8rem' }}
                                            >
                                              첨부 보고서 PDF 보기 <ExternalIcon size={12} />
                                            </a>
                                          ) : null}
                                        </div>
                                      ))}
                                    </div>
                                  ) : null}
                                </div>
                              ) : null}
                            </div>
                          </li>
                        );
                      })}
                    </ol>

                    {fallbackImgs.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                        {fallbackImgs.map((img, idx) => {
                          const key = `fb-${idx}`;
                          const isOpen = modal.openIds.has(key);
                          return (
                            <div key={img.src + idx} className="evidence-inline-box">
                              <button
                                type="button"
                                className="evidence-inline-trigger"
                                aria-expanded={isOpen}
                                onClick={() => toggleOne(key)}
                              >
                                <span>{img.caption || `${grp.name} 증빙 ${idx + 1}`}</span>
                                <span>{isOpen ? '▴' : '▾'}</span>
                              </button>
                              {isOpen ? (
                                <div className="evidence-inline-body">
                                  <img src={img.src} alt={img.alt} loading="lazy" />
                                  {img.pdf ? (
                                    <a
                                      href={img.pdf}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn-secondary"
                                      style={{ marginTop: 8, minHeight: 34, padding: '0 10px', fontSize: '0.8rem' }}
                                    >
                                      첨부 보고서 PDF 보기 <ExternalIcon size={12} />
                                    </a>
                                  ) : null}
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      {grp.route ? (
                        <Link to={grp.route} className="btn-primary" onClick={() => setModal(null)}>
                          {grp.linkLabel ?? '프로젝트 보기'}
                        </Link>
                      ) : null}
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => jumpToRecords(grp.name)}
                      >
                        관련 기록 모아보기
                      </button>
                    </div>
                  </>
                );
              })()
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

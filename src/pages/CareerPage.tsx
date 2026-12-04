import { startTransition, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CloseIcon, ExternalIcon, SearchIcon } from '../components/Icons';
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

interface ModalState {
  title: string;
  subtitle?: string;
  detail?: string;
  route?: string;
  linkLabel?: string;
  images?: { src: string; alt: string; caption: string; pdf?: string }[];
  isCriteria?: boolean;
}

const TOTAL_RECORDED = CAREER_EVENTS.filter((e) => e.status === 'recorded').length;
const TOTAL_AWARDS = CAREER_EVENTS.filter((e) => e.kind === 'award' || e.kind === 'selection').length;
const TOTAL_ASSIGNMENTS = CAREER_EVENTS.filter((e) => e.kind === 'assignment').length;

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
    const hay = `${grp?.name ?? ''} ${grp?.aliases ?? ''} ${ev.title} ${ev.note ?? ''} ${ev.detail}`.toLocaleLowerCase('ko');
    return hay.includes(q);
  }).toSorted((a, b) => b.date.localeCompare(a.date));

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

  const openGroupModal = (group: CareerGroup) => {
    const cat = CAREER_CATEGORY_MAP.get(group.category);
    setModal({
      title: group.fullName ?? group.name,
      subtitle: `${cat?.label ?? ''} · ${group.note}`,
      detail: group.context,
      route: group.route,
      linkLabel: group.linkLabel,
      images: group.images
    });
  };

  const openEventModal = (ev: CareerEvent) => {
    const grp = CAREER_GROUP_MAP.get(ev.group);
    setModal({
      title: `${grp?.name ?? ev.group} — ${ev.title}`,
      subtitle: `${ev.date}${ev.approximate ? ' 무렵' : ''}${ev.note ? ` · ${ev.note}` : ''}`,
      detail: ev.detail,
      route: ev.route,
      linkLabel: ev.linkLabel,
      images: ev.images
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
              <p className="section-desc">
                2026년 8월 ~ 12월 동안 진행한 프로젝트, 직무부트캠프, 경진대회 및 채용 지원 기록과 증빙 자료입니다.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() =>
                  setModal({
                    title: '집계 및 증빙 기준',
                    subtitle: '2026.08.24 ~ 2026.12.06 기록 기준',
                    isCriteria: true
                  })
                }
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
              <span className="kpi-box-label">누적 활동 기록</span>
              <strong className="kpi-box-val">{TOTAL_RECORDED}건</strong>
              <p className="kpi-box-sub">{CAREER_GROUPS.length}개 활동 그룹</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">직무부트캠프 과제</span>
              <strong className="kpi-box-val">{TOTAL_ASSIGNMENTS}건</strong>
              <p className="kpi-box-sub">Comento 1~4차 완수 · 수료</p>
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
            <p className="section-desc">막대 또는 유형을 클릭하면 아래 활동 로그가 즉시 필터링됩니다.</p>
          </div>
        </div>

        <div className="two-col-grid">
          <article className="panel-card">
            <div className="bento-card-head" style={{ marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>월별 활동 건수</h3>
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
                    onClick={() => setMonthFilter(pressed ? 'all' : m.id)}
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
              <h3 style={{ margin: 0 }}>활동 유형 분포</h3>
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
                    onClick={() => setCategoryFilter(categoryFilter === cat.id ? 'all' : cat.id)}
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
              과정이 남긴 주요 이정표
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
              증빙 3건 살펴보기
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
            <Link to="/projects/project-04-capstone" className="btn-secondary">
              프로젝트 상세 보기
            </Link>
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
              과제·수료증 9건 보기
            </button>
          </article>
        </div>
      </section>

      {/* FILTERABLE LOG */}
      <section className="section-wrap section-divider" aria-labelledby="career-log-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              03 · ACTIVITY LOG
            </span>
            <h2 id="career-log-heading" className="section-title">
              전체 활동 기록
            </h2>
          </div>

          <div className="pill-group" role="group" aria-label="기록 보기 방식">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={viewMode === 'timeline'}
              onClick={() => setViewMode('timeline')}
            >
              타임라인 ({filteredEvents.length})
            </button>
            <button
              type="button"
              className="filter-pill"
              aria-pressed={viewMode === 'groups'}
              onClick={() => setViewMode('groups')}
            >
              활동 카드 ({filteredGroups.length})
            </button>
          </div>
        </div>

        <div className="filter-toolbar">
          <div className="pill-group" role="group" aria-label="활동 유형 필터">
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
              placeholder="활동 이름, 과제 내용 검색…"
              aria-label="활동 이름 검색"
            />
          </label>
        </div>

        {monthFilter !== 'all' || categoryFilter !== 'all' || searchQuery ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
            <span className="mono" role="status" aria-live="polite" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {viewMode === 'timeline' ? `${filteredEvents.length}건` : `${filteredGroups.length}개 활동`} 표시 중
            </span>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setCategoryFilter('all');
                setMonthFilter('all');
                setSearchInput('');
                setSearchQuery('');
              }}
            >
              필터 모두 초기화
            </button>
          </div>
        ) : null}

        {viewMode === 'timeline' ? (
          filteredEvents.length > 0 ? (
            <div className="panel-card">
              <ol className="timeline-list">
                {filteredEvents.map((ev) => {
                  const grp = CAREER_GROUP_MAP.get(ev.group);
                  const cat = grp ? CAREER_CATEGORY_MAP.get(grp.category) : undefined;
                  return (
                    <li key={ev.id} className="timeline-item">
                      <div>
                        <div className="timeline-period">
                          {ev.date}
                          {ev.approximate ? ' 무렵' : ''}
                        </div>
                        {cat ? (
                          <span className="chip" style={{ marginTop: 6 }}>
                            {cat.label}
                          </span>
                        ) : null}
                      </div>
                      <div className="timeline-body">
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                          <h4>
                            {grp?.name ?? ev.group} · {ev.title}
                          </h4>
                          <div style={{ display: 'flex', gap: 8 }}>
                            {ev.images.length > 0 ? (
                              <button
                                type="button"
                                className="btn-secondary"
                                style={{ minHeight: 34, padding: '0 12px', fontSize: '0.8rem' }}
                                onClick={() => openEventModal(ev)}
                              >
                                증빙 {ev.images.length}건
                              </button>
                            ) : null}
                            {ev.route ? (
                              <Link
                                to={ev.route}
                                className="btn-ghost"
                                style={{ minHeight: 34, padding: '0 10px', fontSize: '0.8rem' }}
                              >
                                {ev.linkLabel ?? '상세 보기'}
                              </Link>
                            ) : null}
                          </div>
                        </div>
                        <p>{ev.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : (
            <div className="panel-card" style={{ textAlign: 'center', padding: 40 }}>
              <p>선택한 조건에 해당하는 활동 기록이 없습니다.</p>
            </div>
          )
        ) : (
          <div className="directory-grid">
            {filteredGroups.map((grp) => {
              const cat = CAREER_CATEGORY_MAP.get(grp.category);
              const count = CAREER_EVENTS.filter((e) => e.group === grp.id).length;
              return (
                <article key={grp.id} className="directory-card">
                  <div className="directory-card-meta">
                    <span className="chip">{cat?.label ?? grp.category}</span>
                    <span>{count}단계 기록</span>
                  </div>
                  <h3>{grp.name}</h3>
                  <p>{grp.note}</p>
                  {grp.context ? (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{grp.context}</p>
                  ) : null}
                  <div className="directory-card-foot">
                    {grp.images.length > 0 ? (
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ minHeight: 36, padding: '0 12px', fontSize: '0.82rem' }}
                        onClick={() => openGroupModal(grp)}
                      >
                        증빙 {grp.images.length}건 보기
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>텍스트 기록</span>
                    )}
                    {grp.route ? (
                      <Link to={grp.route} className="btn-ghost">
                        {grp.linkLabel ?? '이동'}
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* EVIDENCE / CRITERIA MODAL */}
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
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <h2 id="career-modal-title" style={{ margin: 0, fontSize: '1.22rem' }}>
                  {modal.title}
                </h2>
                {modal.subtitle ? (
                  <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    {modal.subtitle}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="모달 닫기"
                onClick={() => setModal(null)}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {modal.isCriteria ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <p style={{ margin: 0 }}>
                  모든 취업·학습 활동은 날짜, 참여 프로그램, 결과물(제출 화면·보고서·이수증)을 구분하여 기록합니다.
                </p>
                <ul className="bento-list">
                  <li>총 활동 기록: 2026.08.24 ~ 12.06 기간의 27개 이벤트</li>
                  <li>접속만 보관한 세션(예: 팀 소다 인터뷰 접속)은 학습 성과로 과대 집계하지 않고 원문 그대로 표기합니다.</li>
                  <li>PDF 보고서와 증빙 캡처는 각 활동 카드 모달에서 바로 열람할 수 있습니다.</li>
                </ul>
              </div>
            ) : (
              <>
                {modal.detail ? (
                  <p style={{ margin: '0 0 14px', fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
                    {modal.detail}
                  </p>
                ) : null}

                {modal.images && modal.images.length > 0 ? (
                  <div className="evidence-grid">
                    {modal.images.map((img) => (
                      <figure key={img.src + img.caption} className="evidence-figure">
                        <img src={img.src} alt={img.alt} loading="lazy" />
                        <figcaption>
                          {img.caption}
                          {img.pdf ? (
                            <div style={{ marginTop: 6 }}>
                              <a
                                href={img.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--accent-primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              >
                                PDF 보고서 열기 <ExternalIcon size={12} />
                              </a>
                            </div>
                          ) : null}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}

                {modal.route ? (
                  <div style={{ marginTop: 18 }}>
                    <Link to={modal.route} className="btn-primary" onClick={() => setModal(null)}>
                      {modal.linkLabel ?? '관련 프로젝트 보기'}
                    </Link>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

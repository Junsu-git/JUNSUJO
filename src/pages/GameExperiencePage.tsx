import { startTransition, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchIcon } from '../components/Icons';
import {
  ALL_PLAYED_GAMES,
  FEATURED_IMPRESSIONS,
  LINKED_GAME_REPORTS,
  TOP_PLAYED_BARS
} from '../data/gameExperienceData';

type GameFilter = 'all' | 'pc' | 'mobile' | '100h';

const GAME_FILTERS: { id: GameFilter; label: string }[] = [
  { id: 'all', label: '전체 (39)' },
  { id: 'pc', label: 'PC · 콘솔' },
  { id: 'mobile', label: '모바일 · 서브컬처' },
  { id: '100h', label: '100시간+ 장기' }
];

export default function GameExperiencePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = (searchParams.get('filter') as GameFilter) || 'all';

  const [filter, setFilter] = useState<GameFilter>(initialFilter);
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = '게임 플레이 이력 | 조준수 포트폴리오';
  }, []);

  useEffect(() => {
    const next = new URLSearchParams();
    if (filter !== 'all') next.set('filter', filter);
    setSearchParams(next, { replace: true });
  }, [filter, setSearchParams]);

  const q = query.trim().toLocaleLowerCase('ko');
  const filteredGames = ALL_PLAYED_GAMES.filter((game) => {
    if (filter === 'pc' && game.cat !== 'pc') return false;
    if (filter === 'mobile' && game.cat !== 'mobile') return false;
    if (filter === '100h' && game.hours < 100) return false;
    if (q && !`${game.name} ${game.note} ${game.timeText}`.toLocaleLowerCase('ko').includes(q)) {
      return false;
    }
    return true;
  });

  return (
    <>
      <section className="hero-band" aria-labelledby="ge-title">
        <div className="section-wrap section-wrap-tight">
          <div className="section-head" style={{ marginBottom: 24 }}>
            <div>
              <span className="section-kicker" translate="no">
                GAME PLAY ARCHIVE · PC · CONSOLE · MOBILE
              </span>
              <h1 id="ge-title" className="hero-headline" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.55rem)' }}>
                직접 플레이하고, 구조를 익히다
              </h1>
              <p className="section-desc">
                39종 게임의 실플레이 타임, 진행도, 감상과 마켓 순위 연계 실플레이 분석 과제를 정리했습니다.
              </p>
            </div>
            <Link to="/projects/sub-11-coursework" className="btn-secondary">
              수업 과제 컬렉션
            </Link>
          </div>

          <div className="kpi-strip-4" aria-label="플레이 이력 요약">
            <div className="kpi-box">
              <span className="kpi-box-label">기록된 게임</span>
              <strong className="kpi-box-val">39종</strong>
              <p className="kpi-box-sub">PC · 콘솔 · 모바일 전 장르</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">100시간+ 장기 플레이</span>
              <strong className="kpi-box-val">11작품</strong>
              <p className="kpi-box-sub">최고 철권 7 (786.7시간)</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">상세 감상 기록</span>
              <strong className="kpi-box-val">5작품</strong>
              <p className="kpi-box-sub">몬헌 · 타르코프 · 엘든링 · 발헤임</p>
            </div>
            <div className="kpi-box">
              <span className="kpi-box-label">연계 실플레이 분석</span>
              <strong className="kpi-box-val">3건</strong>
              <p className="kpi-box-sub">신작 · TOP50 분석 과제 연결</p>
            </div>
          </div>

          <div className="panel-card" style={{ marginTop: 20 }}>
            <div className="bento-card-head" style={{ marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: '1.08rem' }}>상위 플레이 타임 TOP 5</h2>
              <span className="chip" translate="no">
                Hours
              </span>
            </div>
            <div className="bar-meter-list">
              {TOP_PLAYED_BARS.map((bar) => (
                <div key={bar.name} className="bar-meter-row">
                  <span className="bar-meter-label">{bar.name}</span>
                  <div className="bar-meter-track" aria-hidden="true">
                    <div className="bar-meter-fill" style={{ width: `${bar.pct}%` }} />
                  </div>
                  <span className="bar-meter-val">{bar.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED IMPRESSIONS */}
      <section className="section-wrap section-wrap-tight" aria-labelledby="ge-featured-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              01 · HIGHLIGHTS
            </span>
            <h2 id="ge-featured-heading" className="section-title">
              대표 감상 &amp; 진행도
            </h2>
          </div>
        </div>

        <div className="three-col-grid">
          {FEATURED_IMPRESSIONS.map((item) => (
            <article key={item.title} className="bento-card">
              <div>
                <div className="bento-card-head">
                  <span className="chip">{item.genre}</span>
                  <span className="chip chip-accent tabular">{item.playtime}</span>
                </div>
                <h3 style={{ margin: '12px 0 6px', fontSize: '1.08rem' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  {item.quote}
                </p>
              </div>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)' }}>{item.progress}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ALL 39 GAMES */}
      <section className="section-wrap section-divider" aria-labelledby="ge-all-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              02 · ALL PLAYED TITLES
            </span>
            <h2 id="ge-all-heading" className="section-title">
              전체 플레이 목록
            </h2>
          </div>
          <span className="chip tabular" role="status" aria-live="polite">
            {filteredGames.length}종 표시 중
          </span>
        </div>

        <div className="filter-toolbar">
          <div className="pill-group" role="group" aria-label="플랫폼 및 시간 필터">
            {GAME_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="filter-pill"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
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
                startTransition(() => setQuery(next));
              }}
              placeholder="게임 이름 또는 진행도 검색…"
              aria-label="게임 이름 검색"
            />
          </label>
        </div>

        {filteredGames.length > 0 ? (
          <div className="directory-grid">
            {filteredGames.map((game) => (
              <article key={game.name} className="directory-card" style={{ padding: 16 }}>
                <div className="directory-card-meta">
                  <span className="chip">{game.cat === 'pc' ? 'PC · 콘솔' : '모바일 · 서브컬처'}</span>
                  <span className="tabular" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                    {game.timeText}
                  </span>
                </div>
                <h3 style={{ fontSize: '1rem' }}>{game.name}</h3>
                <p>{game.note}</p>
                {game.hours >= 100 ? (
                  <div>
                    <span className="chip chip-emerald" translate="no">
                      100h+
                    </span>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="panel-card" style={{ textAlign: 'center', padding: 40 }}>
            <p style={{ margin: '0 0 12px' }}>검색 결과에 해당하는 게임이 없습니다.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setFilter('all');
                setSearchInput('');
                setQuery('');
              }}
            >
              전체 목록 보기
            </button>
          </div>
        )}
      </section>

      {/* LINKED REPORTS */}
      <section className="section-wrap section-wrap-tight section-divider" aria-labelledby="ge-reports-heading">
        <div className="section-head">
          <div>
            <span className="section-kicker" translate="no">
              03 · LINKED REPORTS
            </span>
            <h2 id="ge-reports-heading" className="section-title">
              연계 실플레이 분석 과제
            </h2>
          </div>
        </div>

        <div className="three-col-grid">
          {LINKED_GAME_REPORTS.map((rep) => (
            <Link key={rep.code} to={rep.route} className="bento-card">
              <div>
                <span className="chip chip-accent" translate="no">
                  {rep.code}
                </span>
                <h3 style={{ margin: '12px 0 6px', fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                  {rep.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{rep.desc}</p>
              </div>
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                보고서 열기
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

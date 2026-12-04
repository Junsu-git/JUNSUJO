import { type ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PORTFOLIO_EMAIL, PORTFOLIO_GITHUB } from '../data/portfolioData';

interface SiteLayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: '홈' },
  { to: '/projects/project-04-capstone', label: '대표 프로젝트', matchPrefix: '/projects' },
  { to: '/career', label: '취업 활동' },
  { to: '/game-experience', label: '게임 이력' }
];

export default function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.classList.toggle('nav-locked', menuOpen);
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('nav-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.to === '/') return pathname === '/';
    if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
    return pathname === item.to || pathname.startsWith(`${item.to}/`);
  };

  return (
    <>
      <header className={`nav nav--centre${menuOpen ? ' is-open' : ''}`}>
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            본문 바로가기
          </a>
          <Link className="nav__logo" to="/">
            <span className="mark mark--initial" aria-hidden="true">
              조
            </span>
            <span>조준수</span>
          </Link>

          <nav className="nav__links" aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => (
              <div className="nav__item" key={item.to}>
                <Link
                  className="nav__link"
                  to={item.to}
                  aria-current={isActive(item) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__link"
              href={PORTFOLIO_GITHUB}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a className="btn btn--primary" href={`mailto:${PORTFOLIO_EMAIL}`}>
              이메일 문의
            </a>
          </div>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path
                  d="M4 4l10 10M14 4 4 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path
                  d="M2 5h14M2 13h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main id="top">{children}</main>

      <footer className="footer closing" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">클라이언트와 데이터를 함께 보는 개발자를 찾고 계신가요</h2>
            </div>
            <a className="btn btn--primary btn--xl" href={`mailto:${PORTFOLIO_EMAIL}`}>
              이메일 문의
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-5">
                <Link className="nav__logo" to="/">
                  <span className="mark mark--initial" aria-hidden="true">
                    조
                  </span>
                  <span>조준수</span>
                </Link>
                <p className="footer__lede">
                  유한대학교 컴퓨터소프트웨어공학부 게임콘텐츠전공 3학년 · 평점 4.5 / 4.5
                </p>
              </div>

              <div className="span-3 start-7 footer__col">
                <h4>포트폴리오</h4>
                <ul>
                  <li>
                    <Link to="/">홈</Link>
                  </li>
                  <li>
                    <Link to="/career">취업 활동 (27건)</Link>
                  </li>
                  <li>
                    <Link to="/game-experience">게임 플레이 이력 (39종)</Link>
                  </li>
                </ul>
              </div>

              <div className="span-3 footer__col">
                <h4>대표 프로젝트</h4>
                <ul>
                  <li>
                    <Link to="/projects/project-04-capstone">캡스톤 2D 횡스크롤</Link>
                  </li>
                  <li>
                    <Link to="/projects/project-02-nuri">누리살이 AI 게임</Link>
                  </li>
                  <li>
                    <Link to="/projects/sub-11-coursework">AI 협업 TCP 파이프라인</Link>
                  </li>
                  <li>
                    <a href={PORTFOLIO_GITHUB} target="_blank" rel="noreferrer">
                      GitHub 저장소
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span>© 2026 조준수 · Game Client Developer Portfolio</span>
              <span>{PORTFOLIO_EMAIL}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

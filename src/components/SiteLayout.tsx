import { type ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PORTFOLIO_EMAIL, PORTFOLIO_GITHUB } from '../data/portfolioData';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { type ThemePreference, useTheme } from '../hooks/useTheme';
import {
  ArrowUpIcon,
  CloseIcon,
  CopyIcon,
  ExternalIcon,
  MenuIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon
} from './Icons';

interface SiteLayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: '포트폴리오' },
  { to: '/career', label: '취업 활동' },
  { to: '/game-experience', label: '게임 플레이 이력' },
  { to: '/projects/sub-11-coursework', label: '수업 과제 11종' }
] as const;

const THEME_OPTIONS: { id: ThemePreference; label: string }[] = [
  { id: 'light', label: '라이트 모드' },
  { id: 'dark', label: '다크 모드' },
  { id: 'system', label: '시스템 설정' }
];

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useLocation();
  const { preference, setTheme } = useTheme();
  const { toastMessage, visible: toastVisible, copyEmail } = useCopyEmail();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 240);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">
        본문 바로가기
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <Link className="brand-mark" to="/">
            <span className="brand-badge" translate="no">
              JJ
            </span>
            <span>조준수</span>
            <span className="brand-role" translate="no">
              Unity · C#
            </span>
          </Link>

          <nav className="primary-nav" aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="primary-nav-link"
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <div className="theme-segmented" role="group" aria-label="테마 선택">
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="theme-seg-btn"
                  aria-label={opt.label}
                  aria-pressed={preference === opt.id}
                  title={opt.label}
                  onClick={() => setTheme(opt.id)}
                >
                  {opt.id === 'light' ? (
                    <SunIcon size={15} />
                  ) : opt.id === 'dark' ? (
                    <MoonIcon size={15} />
                  ) : (
                    <MonitorIcon size={15} />
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="header-cta-btn"
              onClick={() => copyEmail(PORTFOLIO_EMAIL)}
              aria-label={`이메일 주소 복사: ${PORTFOLIO_EMAIL}`}
            >
              <CopyIcon size={14} />
              <span>이메일 복사</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav-drawer"
          className={`mobile-nav-drawer${mobileMenuOpen ? ' is-open' : ''}`}
          aria-label="모바일 메뉴"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="primary-nav-link"
              aria-current={pathname === item.to ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            className="btn-secondary"
            style={{ marginTop: 6 }}
            onClick={() => copyEmail(PORTFOLIO_EMAIL)}
          >
            <CopyIcon size={15} />
            <span>이메일 복사 ({PORTFOLIO_EMAIL})</span>
          </button>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>조준수 · 게임 클라이언트 개발 포트폴리오</span>
          <div className="footer-links">
            <Link to="/">포트폴리오</Link>
            <Link to="/career">취업 활동</Link>
            <Link to="/game-experience">게임 플레이 이력</Link>
            <Link to="/projects/sub-11-coursework">과제 아카이브</Link>
            <a href={PORTFOLIO_GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub <ExternalIcon size={12} />
            </a>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top-btn${showBackToTop ? ' is-visible' : ''}`}
        aria-label="페이지 맨 위로 이동"
        tabIndex={showBackToTop ? 0 : -1}
        onClick={scrollToTop}
      >
        <ArrowUpIcon size={18} />
      </button>

      <div
        className={`copy-toast${toastVisible ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toastMessage}
      </div>
    </div>
  );
}

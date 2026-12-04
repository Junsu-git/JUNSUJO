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

export default function SiteLayout({ children }: SiteLayoutProps) {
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
      setShowBackToTop(window.scrollY > 280);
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
          className={`mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}
          aria-label="모바일 메뉴"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={pathname === item.to ? 'page' : undefined}
            >
              <span>{item.label}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              copyEmail(PORTFOLIO_EMAIL);
              setMobileMenuOpen(false);
            }}
          >
            <span>이메일 복사 ({PORTFOLIO_EMAIL})</span>
            <CopyIcon size={15} />
          </button>
          <a href={PORTFOLIO_GITHUB} target="_blank" rel="noreferrer">
            <span>GitHub 저장소</span>
            <ExternalIcon size={15} />
          </a>
        </nav>
      </header>

      <main id="main-content" className="page-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="brand-badge" translate="no">
                JJ
              </span>
              <strong>조준수 · 게임 클라이언트 개발자 포트폴리오</strong>
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              유한대학교 컴퓨터소프트웨어공학부 게임콘텐츠전공 3학년 (평점 4.5 / 4.5) · {PORTFOLIO_EMAIL}
            </p>
          </div>

          <div className="footer-links">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => copyEmail(PORTFOLIO_EMAIL)}
            >
              <CopyIcon size={14} />
              <span>이메일 복사</span>
            </button>
            <a
              className="btn-secondary"
              href={PORTFOLIO_GITHUB}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <ExternalIcon size={14} />
            </a>
            <Link className="btn-primary" to="/career">
              취업 활동 27건
            </Link>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        aria-label="맨 위로 이동"
        onClick={scrollToTop}
      >
        <ArrowUpIcon size={17} />
      </button>

      <div
        className={`toast-banner${toastVisible ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
}

import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const CareerPage = lazy(() => import('./pages/CareerPage'));
const GameExperiencePage = lazy(() => import('./pages/GameExperiencePage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AssignmentDetailPage = lazy(() => import('./pages/AssignmentDetailPage'));

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="section-wrap" style={{ textAlign: 'center' }}>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p className="section-desc" style={{ margin: '12px auto 20px' }}>
        요청하신 주소가 변경되었거나 존재하지 않습니다.
      </p>
      <Link to="/" className="btn-primary">
        홈으로 돌아가기
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollReset />
      <SiteLayout>
        <Suspense
          fallback={
            <div className="section-wrap" role="status" aria-live="polite">
              <p style={{ color: 'var(--text-muted)' }}>페이지를 불러오는 중…</p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/game-experience" element={<GameExperiencePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/assignments/:slug" element={<AssignmentDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </HashRouter>
  );
}

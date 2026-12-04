import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import AssignmentDetailPage from './pages/AssignmentDetailPage';
import CareerPage from './pages/CareerPage';
import GameExperiencePage from './pages/GameExperiencePage';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/game-experience" element={<GameExperiencePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/assignments/:slug" element={<AssignmentDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </SiteLayout>
    </HashRouter>
  );
}

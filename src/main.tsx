import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './kit/system.css';
import './kit/ui/base.css';
import './kit/ui/cards.css';
import './kit/ui/window/fragment.css';
import './kit/motion/motion.css';
import './kit/backgrounds/backgrounds.css';
import './kit/layout/layout.css';
import './kit/icons/icon.css';
import './kit/diagrams/diagram.css';
import './kit/moments/line-carries-colour/moment.css';
import './kit/moments/letters-assemble/moment.css';
import './styles/detail.css';
import './styles/subpages.css';
import './styles/portfolio.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

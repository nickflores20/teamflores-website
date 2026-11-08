import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './fonts.css';

// Motion lives in its own chunk. Start fetching it now, in parallel with hydration. Not at all under reduced motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) window.__motion = import('./motion/motion.js').catch(() => null);

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages hydrate. The dev server serves an empty root and renders.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);

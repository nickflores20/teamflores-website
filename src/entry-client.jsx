import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { preloadKind } from './lazyPages';
import { findRoute } from './config/routes';
import './fonts.css';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages hydrate. The dev server serves an empty root and renders. A split page's chunk is loaded first, so the first client render
// matches the prerendered HTML.
preloadKind(findRoute(window.location.pathname).kind).then(() => {
  if (container.firstElementChild) hydrateRoot(container, app);
  else createRoot(container).render(app);
});

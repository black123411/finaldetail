import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App, {preloadRouteForPath} from './App.tsx';
import './index.css';

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const rootElement = document.getElementById('root')!;

// Download the lazy page chunk for the current URL before React mounts. Until
// then the pre-rendered HTML stays on screen, so mounting never swaps it for a
// loading spinner (the source of the mobile layout shift and LCP delay).
// Never wait more than 4s; slow networks fall back to the normal Suspense path.
const routeReady = Promise.race([
  preloadRouteForPath(window.location.pathname).catch(() => undefined),
  new Promise((resolve) => window.setTimeout(resolve, 4000)),
]);

routeReady.then(() => {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});

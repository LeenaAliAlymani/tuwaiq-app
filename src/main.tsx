import '@fontsource-variable/noto-sans-arabic/index.css';
import '@fontsource-variable/noto-sans/index.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import './design-system/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App';
import { reserveHostBadge } from './lib/hostBadge';
import { enableDragScroll } from './lib/dragScroll';
import { HOME, start } from './app/navigation';

if (location.protocol.startsWith('http')) registerSW({ immediate: true });
enableDragScroll();
reserveHostBadge();
start(HOME);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

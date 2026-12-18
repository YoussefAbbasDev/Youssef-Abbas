import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/cairo';
import App from './App.jsx';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import './index.css';

const container = document.getElementById('root');
// The production build injects a static English prerender inside #root.
// When present, skip the hero intro so the already-painted content stays put.
window.__PRERENDERED__ = Boolean(container?.querySelector('[data-prerender]'));

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>,
);

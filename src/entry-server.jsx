import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

/**
 * Build-time render of the English homepage (the default language).
 * The client hydrates by re-rendering into #root, so no hydration markers
 * are needed — this markup exists so crawlers and AI readers that do not
 * execute JavaScript can read the full page content from the HTML itself.
 */
export function render() {
  return renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </React.StrictMode>,
  );
}

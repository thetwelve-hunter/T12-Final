// Defensive Polyfills for sandboxed/iframe/Vite environment
if (typeof window !== 'undefined') {
  // 1. Safeguard window.matchMedia
  if (!window.matchMedia) {
    window.matchMedia = function(query) {
      return {
        matches: false,
        media: query,
        onchange: null,
        addListener: function() {},
        removeListener: function() {},
        addEventListener: function() {},
        removeEventListener: function() {},
        dispatchEvent: function() { return false; },
      } as any;
    };
  } else {
    // Ensure existing matchMedia returned objects have all methods
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = function(query) {
      const mql = originalMatchMedia(query);
      if (mql) {
        if (!mql.addListener) mql.addListener = function() {};
        if (!mql.removeListener) mql.removeListener = function() {};
        if (!mql.addEventListener) mql.addEventListener = function() {};
        if (!mql.removeEventListener) mql.removeEventListener = function() {};
      }
      return mql;
    };
  }

  // 2. Safeguard window.process for Node/browser hybrid libraries (e.g. Firebase, Protobuf)
  if (!(window as any).process) {
    (window as any).process = {
      env: {},
      nextTick: (cb: any) => setTimeout(cb, 0),
      emit: () => {},
      on: () => {},
      addListener: () => {},
      removeListener: () => {},
      stderr: { write: () => {} },
      stdout: { write: () => {} },
    };
  } else {
    const proc = (window as any).process;
    if (!proc.emit) proc.emit = () => {};
    if (!proc.on) proc.on = () => {};
    if (!proc.addListener) proc.addListener = () => {};
    if (!proc.removeListener) proc.removeListener = () => {};
  }
}

// Ensure globalThis.process is also set
if (typeof globalThis !== 'undefined' && !(globalThis as any).process) {
  (globalThis as any).process = (window as any).process;
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import App from './App';
import { find } from './pages/list';

// Addresses from the one-page version of this site.
const moved = { '#work': '/work', '#experience': '/experience', '#skills': '/about', '#method': '/about', '#wins': '/experience', '#contact': '/contact' };
if (location.pathname === '/' && moved[location.hash]) location.replace(moved[location.hash]);

hydrateRoot(document.getElementById('root'), <App path={find(location.pathname).path} />);
inject();

// The 3D code is large, so it waits until the page can be read. Without WebGL the page simply stays black.
const wake = async () => {
  if (navigator.connection?.saveData) return;
  const canvas = document.getElementById('core');
  try {
    if (!document.createElement('canvas').getContext('webgl2')) return;
    const { start } = await import('./scene/core');
    window.core = await start(canvas);
    document.documentElement.classList.add('live');
    dispatchEvent(new Event('core'));
  } catch (error) { console.warn('The 3D view could not start.', error); }
};
if (document.readyState === 'complete') wake(); else addEventListener('load', () => setTimeout(wake, 50));

import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import { pageFromPath, pageIds, paths } from './pages';

function redirectBookmark() {
  const legacy = pageIds.find(id => location.hash === '#' + id);
  if (legacy) location.replace(paths[legacy] + location.search);
  return !!legacy;
}

if (!redirectBookmark()) {
  window.addEventListener('hashchange', redirectBookmark);
  hydrateRoot(document.getElementById('root')!,
    <React.StrictMode>
      <App page={pageFromPath(location.pathname) ?? 'home'} />
    </React.StrictMode>
  );
}

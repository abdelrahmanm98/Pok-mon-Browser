import React from 'react';
import { AppRouter } from './components/layout/AppRouter';
import { AppRouterServer } from './components/layout/AppRouterServer';
import './index.css';

function App({ url, initialData }) {
  const currentUrl =
    url || (typeof window !== 'undefined' ? window.location.href : '/');

  const isSSR = typeof window === 'undefined';

  if (isSSR) {
    return <AppRouterServer url={currentUrl} initialData={initialData} />;
  }

  return <AppRouter url={currentUrl} />;
}

export default App;

import { useState, useEffect } from 'react';

export type AppRoute = 
  | { type: 'home' }
  | { type: 'about' }
  | { type: 'services' }
  | { type: 'contact' }
  | { type: 'products'; category?: string; query?: string }
  | { type: 'product-detail'; slug: string };

function parsePath(pathname: string, search: string): AppRoute {
  // Normalize pathname: remove trailing slash
  const path = pathname.replace(/\/+$/, '') || '/';
  const searchParams = new URLSearchParams(search);

  if (path === '' || path === '/') {
    return { type: 'home' };
  }

  if (path === '/about') {
    return { type: 'about' };
  }

  if (path === '/services') {
    return { type: 'services' };
  }

  if (path === '/contact') {
    return { type: 'contact' };
  }

  if (path === '/products') {
    const category = searchParams.get('category') || undefined;
    const query = searchParams.get('q') || undefined;
    return { type: 'products', category, query };
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    return { type: 'product-detail', slug: productMatch[1] };
  }

  // Fallback to home
  return { type: 'home' };
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parsePath(window.location.pathname, window.location.search)
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePath(window.location.pathname, window.location.search));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (url: string) => {
    window.history.pushState({}, '', url);
    const parsed = new URL(url, window.location.origin);
    setRoute(parsePath(parsed.pathname, parsed.search));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { route, navigate };
}

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ROUTE_META } from '../data/siteContent';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
  getQueryParam: (key: string) => string | null;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

function updateDocumentMeta(pathname: string) {
  const meta = ROUTE_META[pathname] || ROUTE_META['/'];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }));

  useEffect(() => {
    updateDocumentMeta(locationState.pathname);
  }, [locationState.pathname]);

  useEffect(() => {
    const onPopState = () => {
      const nextPathname = normalizePath(window.location.pathname);
      updateDocumentMeta(nextPathname);
      setLocationState({
        pathname: nextPathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathAndQuery, hash] = to.split('#');
    const [rawPath, rawQuery] = pathAndQuery.split('?');
    const nextPathname = normalizePath(rawPath || '/');
    const nextSearch = rawQuery ? `?${rawQuery}` : '';
    const nextUrl = `${nextPathname}${nextSearch}${hash ? `#${hash}` : ''}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    updateDocumentMeta(nextPathname);

    if (nextUrl !== currentUrl) {
      window.history.pushState(null, '', nextUrl);
    }

    setLocationState({
      pathname: nextPathname,
      search: nextSearch,
    });

    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const getQueryParam = useCallback(
    (key: string) => {
      const params = new URLSearchParams(locationState.search);
      return params.get(key);
    },
    [locationState.search]
  );

  return (
    <RouterContext.Provider
      value={{
        pathname: locationState.pathname,
        search: locationState.search,
        navigate,
        getQueryParam,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: React.ReactNode;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

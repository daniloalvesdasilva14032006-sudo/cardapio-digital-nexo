import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { applyStoreThemeAndMeta } from './applyTheme';
import { DEFAULT_STORE_ID, STORE_LIST, STORE_REGISTRY, resolveInitialStoreId } from './stores';
import type { StoreConfig } from './types';

interface StoreContextValue {
  store: StoreConfig;
  availableDemos: StoreConfig[];
  canSwitchDemo: boolean;
  switchDemo: (storeId: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [storeId, setStoreId] = useState<string>(() => resolveInitialStoreId());
  const store = STORE_REGISTRY[storeId] ?? STORE_REGISTRY[DEFAULT_STORE_ID];
  const availableDemos = STORE_LIST.filter((s) => s.isDemo);
  const canSwitchDemo = store.isDemo && availableDemos.length > 1;

  useEffect(() => {
    applyStoreThemeAndMeta(store);
  }, [store]);

  useEffect(() => {
    const onPopState = () => setStoreId(resolveInitialStoreId());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const switchDemo = useCallback((nextId: string) => {
    if (!STORE_REGISTRY[nextId]) return;
    setStoreId(nextId);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextId === DEFAULT_STORE_ID) {
        url.searchParams.delete('demo');
      } else {
        url.searchParams.set('demo', nextId);
      }
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <StoreContext.Provider value={{ store, availableDemos, canSwitchDemo, switchDemo }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore deve ser usado dentro de <StoreProvider>.');
  return ctx;
}

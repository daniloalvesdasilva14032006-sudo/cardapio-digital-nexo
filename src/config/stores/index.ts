import type { StoreConfig } from '../types';
import { brasaPrimeStore } from './brasaPrime';
import { fornoNobileStore } from './fornoNobile';

export const STORE_REGISTRY: Record<string, StoreConfig> = {
  'brasa-prime': brasaPrimeStore,
  'forno-nobile': fornoNobileStore,
};

export const STORE_LIST: StoreConfig[] = Object.values(STORE_REGISTRY);

/** Loja padrão quando não houver VITE_STORE nem parâmetro ?demo= na URL */
export const DEFAULT_STORE_ID: keyof typeof STORE_REGISTRY = 'brasa-prime';

export function resolveInitialStoreId(): string {
  const envStore = import.meta.env.VITE_STORE?.trim();

  if (typeof window !== 'undefined') {
    const base = (envStore && STORE_REGISTRY[envStore]) || STORE_REGISTRY[DEFAULT_STORE_ID];
    if (base?.isDemo) {
      const demoParam = new URLSearchParams(window.location.search).get('demo')?.trim();
      if (demoParam && STORE_REGISTRY[demoParam]) {
        return demoParam;
      }
    }
  }

  if (envStore && STORE_REGISTRY[envStore]) {
    return envStore;
  }

  return DEFAULT_STORE_ID;
}

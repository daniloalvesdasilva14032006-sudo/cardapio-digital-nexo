import type { StoreConfig } from './types';

function buildFaviconUri(store: StoreConfig): string {
  if (store.brand.logo.type === 'image') return store.brand.logo.src;
  const letter = (store.brand.logo.markLetter[0] || 'B').toUpperCase();
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">',
    `<rect width="64" height="64" rx="14" fill="${store.theme.darkBg}"/>`,
    '<circle cx="32" cy="32" r="22" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2"/>',
    `<text x="32" y="40" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="27" font-weight="800">${letter}</text>`,
    `<rect x="23" y="47" width="18" height="3.5" rx="1.75" fill="${store.theme.accentVivid}"/>`,
    '</svg>',
  ].join('');
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function applyStoreThemeAndMeta(store: StoreConfig): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const t = store.theme;

  root.dataset.store = store.id;
  root.style.setProperty('--store-dark-950', t.darkBgDeep);
  root.style.setProperty('--store-dark-900', t.darkBg);
  root.style.setProperty('--store-dark-800', t.darkSurface);
  root.style.setProperty('--store-scrim-rgb', t.darkScrimRgb);
  root.style.setProperty('--page-bg', t.pageBg);
  root.style.setProperty('--surface-card', t.surfaceCard);
  root.style.setProperty('--surface-subtle', t.surfaceSubtle);
  root.style.setProperty('--accent-cta', t.accentCta);
  root.style.setProperty('--accent-cta-hover', t.accentCtaHover);
  root.style.setProperty('--accent-vivid', t.accentVivid);
  root.style.setProperty('--accent-on-light', t.accentOnLight);
  root.style.setProperty('--accent-rgb', t.accentRgb);
  root.style.setProperty('--accent-chip-text', t.accentChipText);

  document.title = store.seo.title;
  document
    .querySelector<HTMLMetaElement>('meta[name="description"]')
    ?.setAttribute('content', store.seo.description);
  document
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute('content', store.seo.themeColor);
  const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (icon) icon.href = buildFaviconUri(store);
}

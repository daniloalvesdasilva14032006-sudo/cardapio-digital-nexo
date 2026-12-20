import { useStore } from '../config/StoreContext';

export function StoreLogo() {
  const { store } = useStore();
  const { logo } = store.brand;

  if (logo.type === 'image') {
    return (
      <span className="store-logo">
        <img src={logo.src} alt={logo.alt} className="store-logo__img" />
        {logo.tagline && <span className="store-logo__sub">{logo.tagline}</span>}
      </span>
    );
  }

  const letter = (logo.markLetter[0] || 'B').toUpperCase();

  return (
    <span className="store-logo">
      <svg className="store-logo__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill={store.theme.darkSurface} />
        <circle cx="20" cy="20" r="14.5" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
        <text
          x="20"
          y="25"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontSize="17"
          fontWeight="800"
        >
          {letter}
        </text>
        <rect x="14.5" y="29.5" width="11" height="2.4" rx="1.2" fill={store.theme.accentVivid} />
      </svg>
      <span className="store-logo__text">
        <span className="store-logo__name">
          {logo.primaryName} <span>{logo.accentName}</span>
        </span>
        <span className="store-logo__sub">{logo.tagline}</span>
      </span>
    </span>
  );
}

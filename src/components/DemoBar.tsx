import { X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../config/StoreContext';

export function DemoBar() {
  const { store, availableDemos, canSwitchDemo, switchDemo } = useStore();
  const [dismissed, setDismissed] = useState(false);

  if (!store.isDemo || dismissed) return null;

  return (
    <div className="demo-bar" role="region" aria-label="Aviso de demonstração">
      <div className="container demo-bar__inner">
        <div className="demo-bar__content">
          <span className="demo-bar__dot" aria-hidden="true" />
          <span>{store.demoBannerText}</span>
        </div>

        <div className="demo-bar__controls">
          {canSwitchDemo && (
            <div className="demo-switcher" role="group" aria-label="Alternar demonstração de cardápio">
              {availableDemos.map((demo) => {
                const active = demo.id === store.id;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    className={`demo-switcher__btn ${active ? 'demo-switcher__btn--active' : ''}`}
                    aria-pressed={active}
                    onClick={() => switchDemo(demo.id)}
                  >
                    {demo.demoLabel}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            className="demo-bar__close"
            onClick={() => setDismissed(true)}
            aria-label="Fechar aviso"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

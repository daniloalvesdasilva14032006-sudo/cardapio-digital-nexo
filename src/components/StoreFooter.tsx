import { useStore } from '../config/StoreContext';
import { StoreLogo } from './StoreLogo';

export function StoreFooter() {
  const { store } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="store-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <StoreLogo />
            <p style={{ marginTop: '0.9rem', fontSize: '0.9rem', color: 'var(--ink-on-dark-muted)', maxWidth: '38ch' }}>
              Cardápio digital leve e responsivo para pedidos diretos no WhatsApp sem taxas por
              pedido.
            </p>
            {store.isDemo && (
              <p
                style={{
                  marginTop: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--accent-vivid)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Produto comercial white-label · {store.agencyName}
              </p>
            )}
          </div>

          <div>
            <h2 className="footer-title">Horários e Entrega</h2>
            <div className="footer-list">
              <p>{store.contact.hoursLine1}</p>
              <p>{store.contact.hoursLine2}</p>
              <p>Pagamentos: {store.operations.paymentMethods.join(', ')}</p>
            </div>
          </div>

          <div>
            <h2 className="footer-title">
              Contato {store.isDemo ? `(${store.contact.badgeLabel})` : ''}
            </h2>
            <div className="footer-list">
              <p>{store.contact.phoneDisplay}</p>
              <p>{store.contact.addressLine1}</p>
              <p>{store.contact.addressLine2}</p>
              {store.isDemo && (
                <p style={{ fontSize: '0.78rem' }}>
                  Personalizável em <code>{store.contact.configHintFile}</code>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} <strong>{store.brand.name}</strong> — {store.footer.legalDisclaimer}
          </p>
          <p>
            Desenvolvido por <strong>{store.agencyName}</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}

import {
  Bike,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  PencilLine,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from '../config/StoreContext';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl, formatBRL, formatBrazilianPhone } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type FulfillmentMode = 'entrega' | 'retirada';

interface CheckoutErrors {
  customerName?: string;
  customerPhone?: string;
  address?: string;
  neighborhood?: string;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { store } = useStore();
  const { lines, subtotal, updateQuantity, removeLine, clearCart } = useCart();

  const [mode, setMode] = useState<FulfillmentMode>('entrega');
  const [payment, setPayment] = useState<string>(store.operations.paymentMethods[0] ?? 'Pix');
  const [changeFor, setChangeFor] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [complement, setComplement] = useState('');
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [receiptText, setReceiptText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPayment(store.operations.paymentMethods[0] ?? 'Pix');
    setReceiptText(null);
  }, [store.id, store.operations.paymentMethods]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const deliveryFee = mode === 'entrega' ? store.operations.deliveryFee : 0;
  const grandTotal = subtotal + deliveryFee;

  const buildOrderReceipt = (): string => {
    const out: string[] = [
      `Olá, *${store.brand.name}*! Gostaria de fazer um pedido:`,
      '',
      '*ITENS DO PEDIDO*',
    ];

    for (const line of lines) {
      out.push(`• ${line.quantity}x ${line.name} — ${formatBRL(line.unitPrice * line.quantity)}`);
      for (const opt of line.selectedOptions) {
        const extra =
          opt.priceDelta > 0
            ? ` (+${formatBRL(opt.priceDelta)})`
            : opt.priceDelta < 0
              ? ` (-${formatBRL(Math.abs(opt.priceDelta))})`
              : '';
        out.push(`   ↳ ${opt.label}${extra}`);
      }
      if (line.note) {
        out.push(`   ↳ Obs.: ${line.note}`);
      }
    }

    out.push('');
    out.push(`*Subtotal:* ${formatBRL(subtotal)}`);
    if (mode === 'entrega') {
      out.push(`*Entrega:* ${formatBRL(deliveryFee)}`);
    } else {
      out.push('*Retirada no local:* Grátis');
    }
    out.push(`*TOTAL:* ${formatBRL(grandTotal)}`);
    out.push('');
    out.push(`*Cliente:* ${customerName.trim()}`);
    out.push(`*WhatsApp:* ${customerPhone.trim()}`);
    out.push(`*Modalidade:* ${mode === 'entrega' ? 'Entrega (Delivery)' : 'Retirar no local'}`);

    if (mode === 'entrega') {
      const comp = complement.trim() ? ` (${complement.trim()})` : '';
      out.push(`*Endereço:* ${address.trim()}${comp} — Bairro: ${neighborhood.trim()}`);
    }

    const changeNote =
      payment === 'Dinheiro' && changeFor.trim() ? ` (troco para ${changeFor.trim()})` : '';
    out.push(`*Pagamento:* ${payment}${changeNote}`);

    if (store.isDemo) {
      out.push('', `(Pedido montado no cardápio demonstrativo ${store.brand.name} · ${store.agencyName})`);
    }

    return out.join('\n');
  };

  const handlePrepareOrder = (e: FormEvent) => {
    e.preventDefault();
    const nextErr: CheckoutErrors = {};

    if (customerName.trim().length < 2) {
      nextErr.customerName = 'Informe seu nome.';
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      nextErr.customerPhone = 'Informe um WhatsApp válido com DDD.';
    }
    if (mode === 'entrega') {
      if (address.trim().length < 5) {
        nextErr.address = 'Informe rua e número para a entrega.';
      }
      if (neighborhood.trim().length < 2) {
        nextErr.neighborhood = 'Informe o bairro.';
      }
    }

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      const firstId = Object.keys(nextErr)[0];
      document.getElementById(`checkout-${firstId}`)?.focus();
      return;
    }

    setErrors({});
    setCopied(false);
    setReceiptText(buildOrderReceipt());
  };

  const handleCopy = async () => {
    if (!receiptText) return;
    try {
      await navigator.clipboard.writeText(receiptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return createPortal(
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de pedido"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cart-drawer">
        <div className="cart-drawer__head">
          <h2 className="cart-drawer__title">
            {receiptText ? 'Pedido pronto para WhatsApp' : 'Sua sacola'}
          </h2>
          <button
            type="button"
            className="demo-bar__close"
            style={{ color: 'var(--ink-primary)' }}
            onClick={onClose}
            aria-label="Fechar sacola"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-drawer__body">
          {lines.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={36} aria-hidden="true" />
              <p>Sua sacola está vazia.</p>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Escolha os itens no cardápio para montar o pedido e enviar no WhatsApp.
              </p>
              <button type="button" className="btn btn--primary" onClick={onClose}>
                Explorar cardápio
              </button>
            </div>
          ) : receiptText ? (
            <>
              <div className="receipt-alert" role="status" aria-live="polite">
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>Resumo do pedido pronto para envio.</strong>{' '}
                  {store.isDemo
                    ? 'Este é um cardápio demonstrativo sem cobrança online ou servidor. Revise os itens abaixo e envie diretamente pelo WhatsApp ou copie o resumo.'
                    : 'Revise seu pedido abaixo e clique no botão verde para enviar diretamente para o nosso WhatsApp.'}
                </div>
              </div>

              <pre className="receipt-pre">{receiptText}</pre>

              <div className="form-stack">
                <a
                  href={buildWhatsAppUrl(store.contact.whatsappNumber, receiptText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp btn--block"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Enviar pedido pelo WhatsApp
                </a>

                <div className="segmented">
                  <button type="button" className="btn btn--ghost" onClick={handleCopy}>
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {copied ? 'Copiado' : 'Copiar'}
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => setReceiptText(null)}
                  >
                    <PencilLine size={16} aria-hidden="true" />
                    Editar
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Itens da sacola */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <p className="checkout-section-label" style={{ marginBottom: 0 }}>
                    Itens selecionados
                  </p>
                  <button
                    type="button"
                    onClick={clearCart}
                    style={{
                      border: 0,
                      background: 'transparent',
                      color: 'var(--ink-muted)',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Limpar sacola
                  </button>
                </div>

                {lines.map((line) => (
                  <div key={line.lineKey} className="cart-line">
                    <img src={line.image} alt="" className="cart-line__img" />
                    <div>
                      <div className="cart-line__top">
                        <span className="cart-line__name">{line.name}</span>
                        <span className="price" style={{ fontSize: '0.9rem' }}>
                          {formatBRL(line.unitPrice * line.quantity)}
                        </span>
                      </div>

                      {line.selectedOptions.length > 0 && (
                        <p className="cart-line__opts">
                          {line.selectedOptions.map((o) => o.label).join(' · ')}
                        </p>
                      )}
                      {line.note && <p className="cart-line__note">Obs.: {line.note}</p>}

                      <div className="cart-line__actions">
                        <div className="qty-mini">
                          <button
                            type="button"
                            aria-label={`Diminuir ${line.name}`}
                            onClick={() => updateQuantity(line.lineKey, -1)}
                          >
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span>{line.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Aumentar ${line.name}`}
                            onClick={() => updateQuantity(line.lineKey, 1)}
                          >
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeLine(line.lineKey)}
                          aria-label={`Remover ${line.name}`}
                          style={{
                            border: 0,
                            background: 'transparent',
                            color: 'var(--ink-muted)',
                            cursor: 'pointer',
                            display: 'inline-flex',
                          }}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Formulário de entrega, pagamento e dados do cliente */}
              <form className="form-stack" onSubmit={handlePrepareOrder} noValidate>
                <div>
                  <p className="checkout-section-label">Como deseja receber?</p>
                  <div className="segmented">
                    <button
                      type="button"
                      className={`seg-btn ${mode === 'entrega' ? 'seg-btn--active' : ''}`}
                      onClick={() => setMode('entrega')}
                    >
                      <Bike size={16} aria-hidden="true" />
                      Entrega ({formatBRL(store.operations.deliveryFee)})
                    </button>
                    <button
                      type="button"
                      className={`seg-btn ${mode === 'retirada' ? 'seg-btn--active' : ''}`}
                      onClick={() => setMode('retirada')}
                    >
                      <Store size={16} aria-hidden="true" />
                      Retirar (Grátis)
                    </button>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="checkout-customerName">Seu nome *</label>
                  <input
                    id="checkout-customerName"
                    type="text"
                    placeholder="Ex.: Lucas Martins"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) setErrors((p) => ({ ...p, customerName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.customerName)}
                    required
                  />
                  {errors.customerName && (
                    <span className="field__err" role="alert">
                      {errors.customerName}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="checkout-customerPhone">Seu WhatsApp *</label>
                  <input
                    id="checkout-customerPhone"
                    type="tel"
                    inputMode="tel"
                    placeholder="(00) 90000-0000"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(formatBrazilianPhone(e.target.value));
                      if (errors.customerPhone) setErrors((p) => ({ ...p, customerPhone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.customerPhone)}
                    required
                  />
                  {errors.customerPhone && (
                    <span className="field__err" role="alert">
                      {errors.customerPhone}
                    </span>
                  )}
                </div>

                {mode === 'entrega' && (
                  <>
                    <div className="field">
                      <label htmlFor="checkout-address">Rua e número *</label>
                      <input
                        id="checkout-address"
                        type="text"
                        placeholder="Ex.: Rua das Flores, 128"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (errors.address) setErrors((p) => ({ ...p, address: undefined }));
                        }}
                        aria-invalid={Boolean(errors.address)}
                        required
                      />
                      {errors.address && (
                        <span className="field__err" role="alert">
                          {errors.address}
                        </span>
                      )}
                    </div>

                    <div className="segmented">
                      <div className="field">
                        <label htmlFor="checkout-neighborhood">Bairro *</label>
                        <input
                          id="checkout-neighborhood"
                          type="text"
                          placeholder="Ex.: Centro"
                          value={neighborhood}
                          onChange={(e) => {
                            setNeighborhood(e.target.value);
                            if (errors.neighborhood) {
                              setErrors((p) => ({ ...p, neighborhood: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.neighborhood)}
                          required
                        />
                        {errors.neighborhood && (
                          <span className="field__err" role="alert">
                            {errors.neighborhood}
                          </span>
                        )}
                      </div>

                      <div className="field">
                        <label htmlFor="checkout-complement">Complemento</label>
                        <input
                          id="checkout-complement"
                          type="text"
                          placeholder="Apto / Casa"
                          value={complement}
                          onChange={(e) => setComplement(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <p className="checkout-section-label">Forma de pagamento (na entrega / retirada)</p>
                  <div className="segmented segmented--three">
                    {store.operations.paymentMethods.map((method) => (
                      <button
                        key={method}
                        type="button"
                        className={`seg-btn ${payment === method ? 'seg-btn--active' : ''}`}
                        onClick={() => setPayment(method)}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {payment === 'Dinheiro' && (
                  <div className="field">
                    <label htmlFor="checkout-change">Troco para quanto? (opcional)</label>
                    <input
                      id="checkout-change"
                      type="text"
                      placeholder="Ex.: R$ 100,00"
                      value={changeFor}
                      onChange={(e) => setChangeFor(e.target.value)}
                    />
                  </div>
                )}

                <div className="totals-box">
                  <div className="totals-row">
                    <span>Subtotal</span>
                    <span className="price">{formatBRL(subtotal)}</span>
                  </div>
                  <div className="totals-row">
                    <span>{mode === 'entrega' ? 'Taxa de entrega (ilustrativa)' : 'Retirada no balcão'}</span>
                    <span className="price">{mode === 'entrega' ? formatBRL(deliveryFee) : 'Grátis'}</span>
                  </div>
                  <div className="totals-row totals-row--grand">
                    <span>Total estimado</span>
                    <span className="price">{formatBRL(grandTotal)}</span>
                  </div>
                </div>

                <p className="honesty-note">
                  Sem cobrança online: ao confirmar, o pedido é validado no navegador e organizado em
                  uma mensagem pronta para enviar direto no WhatsApp.
                </p>

                <button type="submit" className="btn btn--primary btn--block">
                  <MessageCircle size={18} aria-hidden="true" />
                  Preparar pedido para WhatsApp
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

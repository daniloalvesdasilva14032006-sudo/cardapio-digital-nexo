import { Bike, Clock, ShoppingBag, Store } from 'lucide-react';
import { useStore } from '../config/StoreContext';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../utils/format';
import { StoreLogo } from './StoreLogo';

interface StoreHeroProps {
  onOpenCart: () => void;
}

export function StoreHero({ onOpenCart }: StoreHeroProps) {
  const { store } = useStore();
  const { totalItems, subtotal } = useCart();

  return (
    <header className="store-hero">
      <div className="store-hero__bg" aria-hidden="true">
        <img
          src={store.brand.heroImage}
          alt=""
          className="store-hero__img"
          style={
            store.brand.heroObjectPosition
              ? { objectPosition: store.brand.heroObjectPosition }
              : undefined
          }
          width={1600}
          height={900}
          fetchPriority="high"
        />
        <div className="store-hero__scrim" />
      </div>

      <div className="container store-hero__inner">
        <div className="store-topbar">
          <StoreLogo />

          <button
            type="button"
            className="header-cart-btn"
            onClick={onOpenCart}
            aria-label={`Abrir sacola com ${totalItems} itens`}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span>{totalItems > 0 ? formatBRL(subtotal) : 'Sacola'}</span>
            {totalItems > 0 && <span className="header-cart-btn__count">{totalItems}</span>}
          </button>
        </div>

        <div className="store-hero__body">
          <p className="store-hero__tag">{store.brand.categoryTag}</p>
          <h1 className="store-hero__title">{store.brand.headline}</h1>
          <p className="store-hero__sub">{store.brand.subheadline}</p>
        </div>

        <div className="store-meta-strip">
          <span className="store-meta-item store-meta-item--open">
            <span className="store-meta-item__dot" aria-hidden="true" />
            {store.operations.statusLabel}
          </span>
          <span className="store-meta-item">
            <Clock size={16} aria-hidden="true" />
            {store.operations.prepTimeLabel}
          </span>
          <span className="store-meta-item">
            <Bike size={16} aria-hidden="true" />
            Entrega {formatBRL(store.operations.deliveryFee)} (ilustrativa)
          </span>
          <span className="store-meta-item">
            <Store size={16} aria-hidden="true" />
            {store.operations.pickupDiscountNote}
          </span>
        </div>
      </div>
    </header>
  );
}

import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../utils/format';

interface FloatingCartBarProps {
  onOpenCart: () => void;
}

export function FloatingCartBar({ onOpenCart }: FloatingCartBarProps) {
  const { totalItems, subtotal } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="floating-cart-wrap">
      <button
        type="button"
        className="floating-cart"
        onClick={onOpenCart}
        aria-label={`Ver sacola com ${totalItems} itens, subtotal ${formatBRL(subtotal)}`}
      >
        <span className="floating-cart__left">
          <span className="floating-cart__badge">{totalItems}</span>
          <ShoppingBag size={18} aria-hidden="true" />
          <span>Ver sacola</span>
        </span>
        <span className="floating-cart__left">
          <span className="price">{formatBRL(subtotal)}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

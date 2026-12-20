import { Plus } from 'lucide-react';
import { useStore } from '../config/StoreContext';
import type { MenuItem } from '../config/types';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../utils/format';

interface MenuSectionProps {
  activeCategory: string;
  searchQuery: string;
  onSelectItem: (item: MenuItem) => void;
  onResetFilters: () => void;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function MenuSection({
  activeCategory,
  searchQuery,
  onSelectItem,
  onResetFilters,
}: MenuSectionProps) {
  const { store } = useStore();
  const { getItemTotalQty } = useCart();

  const q = normalize(searchQuery.trim());
  const visibleCategories =
    activeCategory === 'todos'
      ? store.categories
      : store.categories.filter((c) => c.id === activeCategory);

  const grouped = visibleCategories
    .map((category) => {
      const catItems = store.items.filter((item) => {
        if (item.categoryId !== category.id) return false;
        if (!q) return true;
        return normalize(`${item.name} ${item.description}`).includes(q);
      });
      return { category, items: catItems };
    })
    .filter((entry) => entry.items.length > 0);

  if (grouped.length === 0) {
    return (
      <main className="container menu-main">
        <div className="empty-search">
          <p>Nenhum item encontrado para &ldquo;{searchQuery}&rdquo;.</p>
          <button
            type="button"
            className="btn btn--ghost"
            style={{ marginTop: '1rem' }}
            onClick={onResetFilters}
          >
            Mostrar todo o cardápio
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container menu-main">
      {grouped.map(({ category, items }) => (
        <section
          key={category.id}
          id={`cat-${category.id}`}
          className="menu-group"
          aria-labelledby={`heading-${category.id}`}
        >
          <div className="menu-group__head">
            <h2 id={`heading-${category.id}`} className="menu-group__title">
              {category.label}
            </h2>
            <p className="menu-group__sub">{category.subtitle}</p>
          </div>

          <div className="menu-grid">
            {items.map((item) => {
              const inCartQty = getItemTotalQty(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className="menu-card"
                  onClick={() => onSelectItem(item)}
                  aria-label={`Personalizar e adicionar ${item.name} por ${formatBRL(item.price)}`}
                >
                  <div className="menu-card__info">
                    <div>
                      {(item.badge || inCartQty > 0) && (
                        <div className="menu-card__badges">
                          {item.badge && <span className="menu-badge">{item.badge}</span>}
                          {inCartQty > 0 && (
                            <span className="menu-badge menu-badge--qty">
                              {inCartQty} na sacola
                            </span>
                          )}
                        </div>
                      )}
                      <h3 className="menu-card__title" style={{ marginTop: item.badge || inCartQty > 0 ? '0.35rem' : 0 }}>
                        {item.name}
                      </h3>
                      <p className="menu-card__desc" style={{ marginTop: '0.3rem' }}>
                        {item.description}
                      </p>
                    </div>

                    <div className="menu-card__foot">
                      <span className="price menu-card__price">{formatBRL(item.price)}</span>
                      {item.serves && <span className="menu-card__serves">{item.serves}</span>}
                    </div>
                  </div>

                  <div className="menu-card__media">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="menu-card__img"
                      loading="lazy"
                    />
                    <span className="menu-card__add" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

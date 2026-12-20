import { Search, X } from 'lucide-react';
import { useStore } from '../config/StoreContext';

interface CategoryBarProps {
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function CategoryBar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: CategoryBarProps) {
  const { store } = useStore();

  return (
    <div className="category-nav">
      <div className="container category-nav__inner">
        <div className="category-tabs" role="tablist" aria-label="Categorias do cardápio">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'todos'}
            className={`category-tab ${activeCategory === 'todos' ? 'category-tab--active' : ''}`}
            onClick={() => onSelectCategory('todos')}
          >
            Todos
          </button>
          {store.categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`category-tab ${active ? 'category-tab--active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="search-box">
          <Search size={17} className="search-box__icon" aria-hidden="true" />
          <input
            type="search"
            className="search-box__input"
            placeholder={store.brand.searchPlaceholder}
            aria-label="Buscar itens no cardápio"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-box__clear"
              aria-label="Limpar busca"
              onClick={() => onSearchChange('')}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

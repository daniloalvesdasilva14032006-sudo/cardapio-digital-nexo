import { useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CategoryBar } from './components/CategoryBar';
import { DemoBar } from './components/DemoBar';
import { FloatingCartBar } from './components/FloatingCartBar';
import { ItemModal } from './components/ItemModal';
import { MenuSection } from './components/MenuSection';
import { StoreFooter } from './components/StoreFooter';
import { StoreHero } from './components/StoreHero';
import { StoreProvider, useStore } from './config/StoreContext';
import type { MenuItem } from './config/types';
import { CartProvider } from './context/CartContext';

function StoreExperience() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <DemoBar />
      <StoreHero onOpenCart={() => setCartOpen(true)} />
      <CategoryBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <MenuSection
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSelectItem={setSelectedItem}
        onResetFilters={() => {
          setActiveCategory('todos');
          setSearchQuery('');
        }}
      />
      <StoreFooter />

      <FloatingCartBar onOpenCart={() => setCartOpen(true)} />
      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

function StoreShell() {
  const { store } = useStore();
  return (
    <CartProvider key={store.id}>
      <StoreExperience key={store.id} />
    </CartProvider>
  );
}

export function App() {
  return (
    <StoreProvider>
      <StoreShell />
    </StoreProvider>
  );
}

export default App;

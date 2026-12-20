import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useStore } from '../config/StoreContext';
import type { MenuItem } from '../config/types';

export interface SelectedOptionEntry {
  groupTitle: string;
  choiceId: string;
  label: string;
  priceDelta: number;
}

export interface CartLine {
  lineKey: string;
  itemId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  selectedOptions: SelectedOptionEntry[];
  note: string;
}

interface CartContextValue {
  lines: CartLine[];
  totalItems: number;
  subtotal: number;
  addItem: (
    item: MenuItem,
    quantity: number,
    selectedOptions: SelectedOptionEntry[],
    note: string
  ) => void;
  updateQuantity: (lineKey: string, delta: number) => void;
  removeLine: (lineKey: string) => void;
  clearCart: () => void;
  getItemTotalQty: (itemId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function makeLineKey(
  itemId: string,
  options: SelectedOptionEntry[],
  note: string
): string {
  const optKey = options
    .map((o) => `${o.groupTitle}:${o.choiceId}`)
    .sort()
    .join('|');
  return `${itemId}__${optKey}__${note.trim().toLowerCase()}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { store } = useStore();
  const storageKey = `nexo_cardapio_cart_${store.id}`;

  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as CartLine[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      setLines(saved ? (JSON.parse(saved) as CartLine[]) : []);
    } catch {
      setLines([]);
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(lines));
    } catch {
      // Ignora limitações de privacidade do localStorage
    }
  }, [lines, storageKey]);

  const addItem = useCallback(
    (
      item: MenuItem,
      quantity: number,
      selectedOptions: SelectedOptionEntry[],
      note: string
    ) => {
      const cleanNote = note.trim();
      const optionsSum = selectedOptions.reduce((acc, opt) => acc + opt.priceDelta, 0);
      const unitPrice = Math.max(0, item.price + optionsSum);
      const lineKey = makeLineKey(item.id, selectedOptions, cleanNote);

      setLines((prev) => {
        const existing = prev.find((l) => l.lineKey === lineKey);
        if (existing) {
          return prev.map((l) =>
            l.lineKey === lineKey ? { ...l, quantity: l.quantity + quantity } : l
          );
        }
        return [
          ...prev,
          {
            lineKey,
            itemId: item.id,
            name: item.name,
            image: item.image,
            unitPrice,
            quantity,
            selectedOptions,
            note: cleanNote,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback((lineKey: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((line) =>
          line.lineKey === lineKey ? { ...line, quantity: line.quantity + delta } : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeLine = useCallback((lineKey: string) => {
    setLines((prev) => prev.filter((line) => line.lineKey !== lineKey));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const totalItems = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0),
    [lines]
  );

  const getItemTotalQty = useCallback(
    (itemId: string) =>
      lines.filter((l) => l.itemId === itemId).reduce((acc, l) => acc + l.quantity, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{
        lines,
        totalItems,
        subtotal,
        addItem,
        updateQuantity,
        removeLine,
        clearCart,
        getItemTotalQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>.');
  return ctx;
}

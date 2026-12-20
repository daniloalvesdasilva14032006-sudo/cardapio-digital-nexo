import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { MenuItem, OptionGroup } from '../config/types';
import { useCart, type SelectedOptionEntry } from '../context/CartContext';
import { formatBRL } from '../utils/format';

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

function buildInitialSelections(item: MenuItem): Record<string, string[]> {
  const init: Record<string, string[]> = {};
  for (const group of item.optionGroups ?? []) {
    if (group.required && group.choices.length > 0) {
      init[group.id] = [group.choices[0].id];
    } else {
      init[group.id] = [];
    }
  }
  return init;
}

export function ItemModal({ item, onClose }: ItemModalProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    setQuantity(1);
    setSelections(buildInitialSelections(item));
    setNote('');

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const toggleChoice = (group: OptionGroup, choiceId: string) => {
    setSelections((prev) => {
      const current = prev[group.id] ?? [];
      if (group.maxSelect === 1) {
        return { ...prev, [group.id]: [choiceId] };
      }
      if (current.includes(choiceId)) {
        return { ...prev, [group.id]: current.filter((id) => id !== choiceId) };
      }
      if (current.length >= group.maxSelect) {
        return prev;
      }
      return { ...prev, [group.id]: [...current, choiceId] };
    });
  };

  const selectedEntries: SelectedOptionEntry[] = [];
  for (const group of item.optionGroups ?? []) {
    const chosenIds = selections[group.id] ?? [];
    for (const cid of chosenIds) {
      const choice = group.choices.find((c) => c.id === cid);
      if (choice) {
        selectedEntries.push({
          groupTitle: group.title,
          choiceId: choice.id,
          label: choice.label,
          priceDelta: choice.priceDelta,
        });
      }
    }
  }

  const optionsTotal = selectedEntries.reduce((sum, entry) => sum + entry.priceDelta, 0);
  const unitPrice = Math.max(0, item.price + optionsTotal);
  const lineTotal = unitPrice * quantity;

  const handleConfirm = () => {
    addItem(item, quantity, selectedEntries, note);
    onClose();
  };

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="item-modal">
        <div className="item-modal__hero">
          <img src={item.image} alt={item.imageAlt} className="item-modal__img" />
          <button
            type="button"
            className="item-modal__close"
            onClick={onClose}
            aria-label="Fechar janela do item"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="item-modal__body">
          <div>
            <h2 id="item-modal-title" className="item-modal__title">
              {item.name}
            </h2>
            <p className="item-modal__desc">{item.description}</p>
          </div>

          {(item.optionGroups ?? []).map((group) => {
            const chosen = selections[group.id] ?? [];
            return (
              <div key={group.id} className="option-group">
                <div className="option-group__head">
                  <h3 className="option-group__title">{group.title}</h3>
                  <span
                    className={`option-group__rule ${
                      group.required ? 'option-group__rule--req' : ''
                    }`}
                  >
                    {group.required
                      ? 'Obrigatório'
                      : `Até ${group.maxSelect} ${group.maxSelect === 1 ? 'opção' : 'opções'}`}
                  </span>
                </div>

                <div className="option-list">
                  {group.choices.map((choice) => {
                    const isChecked = chosen.includes(choice.id);
                    const deltaLabel =
                      choice.priceDelta > 0
                        ? `+ ${formatBRL(choice.priceDelta)}`
                        : choice.priceDelta < 0
                          ? `- ${formatBRL(Math.abs(choice.priceDelta))}`
                          : 'Incluso';

                    return (
                      <label
                        key={choice.id}
                        className={`option-row ${isChecked ? 'option-row--selected' : ''}`}
                      >
                        <span className="option-row__left">
                          <input
                            type={group.maxSelect === 1 ? 'radio' : 'checkbox'}
                            name={`group-${group.id}`}
                            className="option-row__input"
                            checked={isChecked}
                            onChange={() => toggleChoice(group, choice.id)}
                          />
                          <span>{choice.label}</span>
                        </span>
                        <span className="option-row__delta">{deltaLabel}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="option-group">
            <div className="option-group__head">
              <label htmlFor="item-kitchen-note" className="option-group__title">
                Alguma observação?
              </label>
              <span className="option-group__rule">Opcional</span>
            </div>
            <textarea
              id="item-kitchen-note"
              className="note-input"
              placeholder="Ex.: Sem cebola, molho à parte, cortar ao meio..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </div>

        <div className="item-modal__footer">
          <div className="qty-stepper" aria-label="Quantidade">
            <button
              type="button"
              className="qty-stepper__btn"
              aria-label="Diminuir quantidade"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <span className="qty-stepper__val">{quantity}</span>
            <button
              type="button"
              className="qty-stepper__btn"
              aria-label="Aumentar quantidade"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="btn btn--primary btn--block"
            onClick={handleConfirm}
          >
            <span>Adicionar</span>
            <span className="price">{formatBRL(lineTotal)}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

import { ArrowRight, Minus, Plus, QrCode, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { CartItem } from '../types/store';
import {
  calculatePixPrice,
  formatBRL,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeShippingReached = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = items.length === 0 ? 0 : freeShippingReached ? 0 : STANDARD_SHIPPING_FEE;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const pixTotal = calculatePixPrice(subtotal) + shippingCost;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-white border-l border-slate-200 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Seu Carrinho
            </h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              ({totalItems} {totalItems === 1 ? 'item' : 'itens'})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-700 mb-2">
              <Truck className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
              {freeShippingReached ? (
                <span className="font-medium text-blue-800">
                  Você desbloqueou Frete Grátis para todo o Brasil.
                </span>
              ) : (
                <span>
                  Faltam <strong className="tabular-nums">{formatBRL(remainingForFreeShipping)}</strong> para Frete Grátis.
                </span>
              )}
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="font-display text-base font-semibold text-slate-900">
                Seu carrinho está vazio
              </p>
              <p className="text-sm text-slate-500 mt-1 max-w-xs">
                Explore as categorias de áudio, notebooks, smartphones e periféricos para adicionar produtos.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continuar comprando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-4 pb-4 border-b border-slate-100 last:border-b-0"
              >
                <div className="w-20 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <ProductVisual
                    name={item.name}
                    imageUrl={item.imageUrl}
                    svgType={item.svgType}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">
                        {item.categoryLabel}
                      </p>
                      <h3 className="text-sm font-semibold text-slate-900 truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 truncate">{item.variantLabel}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId, item.variantId)}
                      aria-label={`Remover ${item.name} do carrinho`}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold text-slate-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-display text-sm font-bold text-slate-900 tabular-nums">
                      {formatBRL(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-slate-900">
                  {formatBRL(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Frete</span>
                <span className="tabular-nums font-medium text-slate-900">
                  {shippingCost === 0 ? 'Grátis' : formatBRL(shippingCost)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <div className="flex items-center gap-1.5 text-blue-700 font-medium">
                  <QrCode className="w-4 h-4" aria-hidden="true" />
                  <span>Total no PIX (5% OFF)</span>
                </div>
                <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
                  {formatBRL(pixTotal)}
                </span>
              </div>
              <p className="text-xs text-slate-500 text-right tabular-nums">
                ou {formatBRL(subtotal + shippingCost)} em até 12× sem juros no cartão
              </p>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full h-11 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Finalizar Compra</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

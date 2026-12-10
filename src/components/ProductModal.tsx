import { useState } from 'react';
import { CreditCard, Minus, Plus, QrCode, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { Product, ProductVariant } from '../types/store';
import { calculatePixPrice, formatBRL } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number, openCheckout?: boolean) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.price + activeVariant.priceDelta;
  const pixUnitPrice = calculatePixPrice(unitPrice);
  const totalCard = unitPrice * quantity;
  const totalPix = pixUnitPrice * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-white/90 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Studio Product Visual + Specs */}
        <div className="lg:col-span-6 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-slate-200">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <ProductVisual
              name={product.name}
              imageUrl={product.imageUrl}
              svgType={product.svgType}
            />
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Especificações Técnicas
            </h3>
            <dl className="divide-y divide-slate-200 border-y border-slate-200">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                  <dt className="text-slate-500">{spec.label}</dt>
                  <dd className="font-medium text-slate-900 text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wide mb-2">
                <span className="font-semibold text-blue-700">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>SKU {product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.stockStatus}</span>
              </div>

              <h2
                id="pdp-title"
                className="font-display text-2xl font-bold text-slate-900 leading-tight pr-8"
              >
                {product.name}
              </h2>

              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Pricing Block */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-center gap-2 text-blue-700">
                  <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    À vista no PIX (5% OFF)
                  </span>
                </div>
                <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {formatBRL(totalPix)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-xs text-slate-600 pt-2 border-t border-slate-200/80">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  <span>Cartão de Crédito</span>
                </div>
                <span className="tabular-nums font-medium text-slate-800">
                  {formatBRL(totalCard)} ou 12× de {formatBRL(totalCard / 12)} sem juros
                </span>
              </div>
            </div>

            {/* Variants */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                Versão / Acabamento
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        selected
                          ? 'border-blue-600 bg-blue-50 text-blue-800 font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {variant.colorHex && (
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                          style={{ backgroundColor: variant.colorHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quantity & Buy Actions */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-slate-900 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Aumentar quantidade"
                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                <span>Garantia de {product.warrantyMonths} meses</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeVariant, quantity, false);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-blue-600 text-blue-700 hover:bg-blue-50 text-sm font-semibold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Adicionar ao Carrinho</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeVariant, quantity, true);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Comprar Agora</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

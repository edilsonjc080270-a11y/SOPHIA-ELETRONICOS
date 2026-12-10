import { Check, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { CategoryId, Product } from '../types/store';
import { STORE_CATEGORIES } from '../data/products';
import { calculatePixPrice, formatBRL } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onInspectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  recentlyAddedId: string | null;
}

export function CatalogSection({
  products,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onInspectProduct,
  onQuickAdd,
  recentlyAddedId,
}: CatalogSectionProps) {
  return (
    <section id="catalogo" className="py-10 sm:py-14 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-blue-700 mb-1.5">
              Produtos Selecionados
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Catálogo por Categoria
            </h2>
          </div>

          <p className="text-sm text-slate-600 tabular-nums">
            Exibindo <span className="font-semibold text-slate-900">{products.length}</span>{' '}
            {products.length === 1 ? 'produto' : 'produtos'}
          </p>
        </div>

        {/* Interactive Category Tabs + Search & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
          <div
            role="tablist"
            aria-label="Filtrar por categoria"
            className="flex items-center gap-1.5 p-1 bg-slate-200/75 rounded-xl overflow-x-auto"
          >
            {STORE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-blue-700 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar produto ou marca..."
                aria-label="Buscar produtos no catálogo"
                className="w-full h-10 pl-9 pr-3 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <div className="relative shrink-0">
              <SlidersHorizontal
                className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Ordenar produtos"
                className="h-10 pl-9 pr-8 rounded-lg bg-white border border-slate-200 text-sm text-slate-700 font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 cursor-pointer"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="py-16 px-6 text-center bg-white rounded-2xl border border-slate-200">
            <p className="font-display text-lg font-semibold text-slate-900">
              Nenhum produto encontrado para essa busca
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Tente alterar o termo pesquisado ou exibir todas as categorias.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('todos');
                onSearchChange('');
              }}
              className="mt-5 inline-flex items-center justify-center h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => {
              const pixPrice = calculatePixPrice(product.price);
              const installment = product.price / 12;
              const isJustAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300"
                >
                  {/* 4:3 Product Image / Hardware Visual */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="relative aspect-[4/3] w-full text-left overflow-hidden bg-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    aria-label={`Ver detalhes de ${product.name}`}
                  >
                    <ProductVisual
                      name={product.name}
                      imageUrl={product.imageUrl}
                      svgType={product.svgType}
                    />
                  </button>

                  {/* Product Card Content */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div>
                      {/* Unboxed Metadata (Zero-Pill Rule) */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wide mb-2">
                        <span className="font-medium text-blue-700">{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.stockStatus}</span>
                        {product.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-700 font-medium">{product.tag}</span>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="text-left block w-full cursor-pointer group-hover:text-blue-700 transition-colors"
                      >
                        <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                          {product.name}
                        </h3>
                      </button>

                      <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>

                    {/* Price & Quick Add Footer */}
                    <div className="pt-4 border-t border-slate-100 flex items-end justify-between gap-4">
                      <div>
                        {product.originalPrice && (
                          <span className="block text-xs text-slate-400 line-through tabular-nums">
                            {formatBRL(product.originalPrice)}
                          </span>
                        )}
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display text-xl font-bold text-slate-900 tabular-nums">
                            {formatBRL(pixPrice)}
                          </span>
                          <span className="text-xs font-semibold text-blue-700">no PIX</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          ou 12× de {formatBRL(installment)} sem juros
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className={`inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isJustAdded
                            ? 'bg-slate-900 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4" aria-hidden="true" />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>Adicionar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

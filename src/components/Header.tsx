import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export function Header({ cartCount, onOpenCart, onOpenOrders }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action?: () => void) => {
    setMobileMenuOpen(false);
    if (action) action();
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          SOPHIA ELETRÔNICOS
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#destaques"
            className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Destaques
          </a>
          <a
            href="#catalogo"
            className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Catálogo
          </a>
          <a
            href="#garantia"
            className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Garantia
          </a>
          <button
            type="button"
            onClick={onOpenOrders}
            className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Meus Pedidos
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho de compras com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
            className="inline-flex items-center gap-2.5 h-10 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Carrinho</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded bg-blue-800 text-xs font-mono font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 shadow-lg">
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            <a
              href="#destaques"
              onClick={() => handleNavClick()}
              className="py-2.5 px-3 rounded-lg hover:bg-slate-100 hover:text-blue-700"
            >
              Destaques
            </a>
            <a
              href="#catalogo"
              onClick={() => handleNavClick()}
              className="py-2.5 px-3 rounded-lg hover:bg-slate-100 hover:text-blue-700"
            >
              Catálogo
            </a>
            <a
              href="#garantia"
              onClick={() => handleNavClick()}
              className="py-2.5 px-3 rounded-lg hover:bg-slate-100 hover:text-blue-700"
            >
              Garantia
            </a>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenOrders)}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-100 hover:text-blue-700 cursor-pointer"
            >
              Meus Pedidos
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

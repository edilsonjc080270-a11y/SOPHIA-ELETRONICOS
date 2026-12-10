/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection, SortOption } from './components/CatalogSection';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OrdersModal } from './components/OrdersModal';
import { ProductModal } from './components/ProductModal';
import { TrustSection } from './components/TrustSection';
import { PRODUCTS } from './data/products';
import { CartItem, CategoryId, OrderRecord, Product, ProductVariant } from './types/store';

const CART_STORAGE_KEY = 'sophia_eletronicos_cart_v1';
const ORDERS_STORAGE_KEY = 'sophia_eletronicos_orders_v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage(CART_STORAGE_KEY, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage(ORDERS_STORAGE_KEY, []),
  );

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'todos' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [selectedCategory, searchQuery, sortBy]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryAndScroll = (category: CategoryId) => {
    setSelectedCategory(category);
    scrollToCatalog();
  };

  const addItemToCart = (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    openCheckoutDirectly = false,
  ) => {
    const unitPrice = product.price + variant.priceDelta;
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id,
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.label,
          name: product.name,
          brand: product.brand,
          categoryLabel: product.categoryLabel,
          unitPrice,
          quantity,
          imageUrl: product.imageUrl,
          svgType: product.svgType,
        },
      ];
    });

    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1500);

    if (openCheckoutDirectly) {
      setCartOpen(false);
      setCheckoutOpen(true);
    }
  };

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants[0];
    addItemToCart(product, defaultVariant, 1, false);
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: Math.min(20, nextQty) } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null),
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId)),
    );
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <main className="flex-1">
        <Hero
          onExploreCatalog={scrollToCatalog}
          onSelectCategory={handleSelectCategoryAndScroll}
        />

        <CatalogSection
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onInspectProduct={setInspectedProduct}
          onQuickAdd={handleQuickAdd}
          recentlyAddedId={recentlyAddedId}
        />

        <TrustSection
          onSelectCategory={handleSelectCategoryAndScroll}
          onOpenOrders={() => setOrdersOpen(true)}
        />
      </main>

      <ProductModal
        key={inspectedProduct?.id ?? 'none'}
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={addItemToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        key={checkoutOpen ? 'checkout-open' : 'checkout-closed'}
        isOpen={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <OrdersModal
        isOpen={ordersOpen}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
      />
    </div>
  );
}

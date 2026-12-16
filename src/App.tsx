import { MessageCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { SpecialDeals } from './components/SpecialDeals';
import { RESTAURANT_INFO } from './data/menuData';
import type { CartItem, MenuCategoryId } from './types/menu';

const CART_STORAGE_KEY = 'midtown_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('pizza-grill');
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = ({
    itemId,
    name,
    categoryLabel,
    variantLabel,
    unitPrice,
    image,
  }: {
    itemId: string;
    name: string;
    categoryLabel: string;
    variantLabel?: string;
    unitPrice: number | null;
    image: string;
  }) => {
    const cartKey = variantLabel ? `${itemId}__${variantLabel}` : itemId;

    setCart((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.cartKey === cartKey);
      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          itemId,
          name,
          categoryLabel,
          variantLabel,
          unitPrice,
          quantity: 1,
          image,
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOrderNow = () => {
    if (cart.length > 0) {
      setCartOpen(true);
      return;
    }
    const dealsEl = document.getElementById('deals');
    if (dealsEl) {
      dealsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] text-[#141112]">
      <Header cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <Hero onOrderNow={handleOrderNow} />
        <SpecialDeals onAddToCart={handleAddToCart} />
        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddToCart={handleAddToCart}
        />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Compact Floating WhatsApp Order Shortcut */}
      <a
        href={RESTAURANT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MidTown on WhatsApp"
        className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#7C1120] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#580B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1120]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </div>
  );
}

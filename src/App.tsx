import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  CurrencyCode,
  HairProduct,
  ProductCategory,
  ThemeMode,
} from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CampaignBanner } from './components/CampaignBanner';
import { TextureShowcase } from './components/TextureShowcase';
import { ProductGallery } from './components/ProductGallery';
import { AtelierSection } from './components/AtelierSection';
import { CareAndFooter } from './components/CareAndFooter';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { ContactPage } from './components/ContactPage';
import { ReturnsPage } from './components/ReturnsPage';
import { ShippingPage } from './components/ShippingPage';

const CART_STORAGE_KEY = 'strands_lagos_bag_v1';
const THEME_STORAGE_KEY = 'strands_lagos_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage failures in restricted sandboxes
    }
    return 'dark';
  });

  const [currency, setCurrency] = useState<CurrencyCode>('NGN');
  const [currentPage, setCurrentPage] = useState<'home' | 'gallery' | 'about' | 'contact' | 'returns' | 'shipping'>(() => {
    if (window.location.hash === '#/gallery') return 'gallery';
    if (window.location.hash === '#/about') return 'about';
    if (window.location.hash === '#/contact') return 'contact';
    if (window.location.hash === '#/returns') return 'returns';
    if (window.location.hash === '#/shipping') return 'shipping';
    return 'home';
  });
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<HairProduct | null>(
    null
  );
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as CartItem[];
    } catch {
      // Fallback to empty bag
    }
    return [];
  });

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/gallery') {
        setCurrentPage('gallery');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#/about') {
        setCurrentPage('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#/contact') {
        setCurrentPage('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#/returns') {
        setCurrentPage('returns');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#/shipping') {
        setCurrentPage('shipping');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentPage('home');
        if (hash && hash !== '#/' && hash !== '#top') {
          const targetId = hash.replace(/^#\/?/, '');
          requestAnimationFrame(() => {
            document
              .getElementById(targetId)
              ?.scrollIntoView({ behavior: 'smooth' });
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: 'home' | 'gallery' | 'about' | 'contact' | 'returns' | 'shipping') => {
    if (page === 'gallery') {
      window.location.hash = '#/gallery';
      setCurrentPage('gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'about') {
      window.location.hash = '#/about';
      setCurrentPage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'contact') {
      window.location.hash = '#/contact';
      setCurrentPage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'returns') {
      window.location.hash = '#/returns';
      setCurrentPage('returns');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'shipping') {
      window.location.hash = '#/shipping';
      setCurrentPage('shipping');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = '#/';
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToBag = (
    product: HairProduct,
    selectedLength: string,
    selectedVariant: string,
    unitPriceNgn: number
  ) => {
    const cartKey = `${product.id}__${selectedLength}__${selectedVariant}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          selectedLength,
          selectedVariant,
          unitPriceNgn,
          quantity: 1,
        },
      ];
    });
  };

  const handleQuickAdd = (product: HairProduct) => {
    const defaultLength = product.lengths[0];
    const defaultVariant = product.capOrWeftOptions[0];
    handleAddToBag(
      product,
      defaultLength.label,
      defaultVariant,
      product.basePriceNgn + defaultLength.priceDeltaNgn
    );
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#1F1916] transition-colors duration-200 dark:bg-[#0E0C0B] dark:text-[#F5EFE8]">
        {/* Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#734B30] dark:bg-[#C59B76]"
        />

        <Navbar
          cartCount={totalBagCount}
          onOpenBag={() => setIsBagOpen(true)}
        />

        <main>
          {currentPage === 'home' ? (
            <>
              <Hero
                theme={theme}
                onToggleTheme={setTheme}
                currency={currency}
                onChangeCurrency={setCurrency}
              />

              <CampaignBanner currency={currency} />

              <TextureShowcase
                onExploreTexture={(category, query) => {
                  setActiveCategory(category);
                  setSearchQuery(query);
                  navigateTo('gallery');
                }}
              />
            </>
          ) : currentPage === 'gallery' ? (
            <div className="pt-20 sm:pt-24">
              <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#6B5A50] transition-colors hover:text-[#1F1916] dark:text-[#C8B9AD] dark:hover:text-[#F5EFE8] cursor-pointer"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>Back to Home</span>
                </button>
              </div>
              <ProductGallery
                products={PRODUCTS}
                currency={currency}
                activeCategory={activeCategory}
                onChangeCategory={setActiveCategory}
                searchQuery={searchQuery}
                onChangeSearchQuery={setSearchQuery}
                onSelectProduct={setSelectedProduct}
                onQuickAdd={handleQuickAdd}
              />
            </div>
          ) : currentPage === 'about' ? (
            <div className="pt-20 sm:pt-24">
              <div className="mx-auto max-w-[1320px] px-6 pt-4 lg:px-10">
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#6B5A50] transition-colors hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8] cursor-pointer"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>Back to Home</span>
                </button>
              </div>

              <section className="mx-auto max-w-[1320px] px-6 pt-10 pb-8 lg:px-10">
                <div className="max-w-3xl">
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#734B30] dark:text-[#C59B76]">
                    About Strands Lagos
                  </p>
                  <h1 className="mt-3 font-serif text-4xl font-light tracking-tight text-[#1F1916] sm:text-5xl dark:text-[#F5EFE8]">
                    Uncompromised Raw Hair, Crafted with Intention
                  </h1>
                  <p className="mt-5 text-base leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                    At Strands Lagos, every bundle and custom unit begins with
                    ethically sourced, 100% unprocessed raw human hair—cuticle-aligned,
                    single-donor, and free from synthetic fillers or harsh chemical
                    coatings. Our strands retain their natural lustre, bounce, and
                    longevity through years of styling, colouring, and wear.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4DAD0] pt-10 md:grid-cols-3 dark:border-[#241F1C]">
                  <div>
                    <h2 className="font-serif text-xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                      Luxury Raw Hair Quality
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                      Each weft and HD lace piece is hand-inspected for uniform
                      density, intact cuticles, and effortless movement—delivering
                      an undetectable, natural finish.
                    </p>
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                      Dedicated Customer Service
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                      From private texture consultations in Victoria Island to
                      custom colour-matching and aftercare guidance, our concierge
                      supports you before and long after your purchase.
                    </p>
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                      Speedy, Reliable Delivery
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                      Orders are carefully packaged and dispatched promptly—with
                      same-day courier options within Lagos and tracked express
                      shipping worldwide.
                    </p>
                  </div>
                </div>
              </section>

              <AtelierSection />
            </div>
          ) : currentPage === 'returns' ? (
            <ReturnsPage onBackHome={() => navigateTo('home')} />
          ) : currentPage === 'shipping' ? (
            <ShippingPage onBackHome={() => navigateTo('home')} />
          ) : (
            <ContactPage onBackHome={() => navigateTo('home')} />
          )}
        </main>

        <CareAndFooter
          theme={theme}
          onToggleTheme={setTheme}
          currency={currency}
          onChangeCurrency={setCurrency}
          onOpenBag={() => setIsBagOpen(true)}
        />

        <ProductDetailModal
          product={selectedProduct}
          currency={currency}
          onClose={() => setSelectedProduct(null)}
          onAddToBag={handleAddToBag}
        />

        <CheckoutDrawer
          isOpen={isBagOpen}
          onClose={() => setIsBagOpen(false)}
          items={cartItems}
          currency={currency}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearBag={() => setCartItems([])}
        />
      </div>
    </MotionConfig>
  );
}

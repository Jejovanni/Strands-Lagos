import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Plus, Search, SlidersHorizontal } from 'lucide-react';
import type {
  CurrencyCode,
  HairProduct,
  ProductCategory,
  SortOption,
} from '../types';
import { formatMoney } from '../utils/format';
import { GalleryAccordion } from './GalleryAccordion';

interface ProductGalleryProps {
  products: HairProduct[];
  currency: CurrencyCode;
  activeCategory: ProductCategory;
  onChangeCategory: (category: ProductCategory) => void;
  searchQuery: string;
  onChangeSearchQuery: (query: string) => void;
  onSelectProduct: (product: HairProduct) => void;
  onQuickAdd: (product: HairProduct) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Raw Bundles',
  'HD Lace Units',
  'Closures',
];

export function ProductGallery({
  products,
  currency,
  activeCategory,
  onChangeCategory,
  searchQuery,
  onChangeSearchQuery,
  onSelectProduct,
  onQuickAdd,
}: ProductGalleryProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.originSpec.toLowerCase().includes(q) ||
        item.textureNote.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePriceNgn - b.basePriceNgn);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePriceNgn - a.basePriceNgn);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const handleQuickAdd = (product: HairProduct) => {
    onQuickAdd(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="gallery"
      className="bg-[#FAF7F2] py-16 transition-colors duration-200 dark:bg-[#0E0C0B] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Editorial Section Intro */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4DAD0] pb-8 dark:border-[#241F1C] lg:flex-row lg:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-[#734B30] dark:text-[#C59B76]">
              Season IV Product Archive
            </p>
            <h2 className="font-display text-balance text-3xl font-medium tracking-tight text-[#1F1916] dark:text-[#F5EFE8] lg:text-4xl">
              Curated Raw &amp; HD Lace Gallery
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
            Minimalist studio editions photographed on travertine stone. Select
            any silhouette to customize length, lace type, and density.
          </p>
        </div>

        {/* 7-Image Lookbook Accordion */}
        <GalleryAccordion />

        {/* Interactive Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Product category filters"
            className="flex flex-wrap items-center gap-1 rounded-md border border-[#E4DAD0] bg-[#F1EAE0] p-1 dark:border-[#26201D] dark:bg-[#171412]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onChangeCategory(category)}
                  className={`relative min-h-[36px] rounded px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#1F1916] dark:text-[#F5EFE8]'
                      : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeGalleryTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded bg-[#FAF7F2] shadow-xs dark:bg-[#26201D]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-56 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#74655A] dark:text-[#8E8074]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onChangeSearchQuery(e.target.value)}
                placeholder="Search texture or lace..."
                aria-label="Search hair products"
                className="min-h-[40px] w-full rounded-md border border-[#E4DAD0] bg-[#F5EFE7] py-2 pl-9 pr-3 text-xs text-[#1F1916] placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#26201D] dark:bg-[#171412] dark:text-[#F5EFE8] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
              />
            </div>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#74655A] dark:text-[#8E8074]"
                aria-hidden="true"
              />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[40px] cursor-pointer appearance-none rounded-md border border-[#E4DAD0] bg-[#F5EFE7] py-2 pl-8 pr-7 text-xs font-medium text-[#1F1916] focus:border-[#734B30] focus:outline-none dark:border-[#26201D] dark:bg-[#171412] dark:text-[#F5EFE8] dark:focus:border-[#C59B76]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Yeezy-Style Studio Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-lg border border-[#E4DAD0] bg-[#F1EAE0]/50 px-6 py-16 text-center dark:border-[#241F1C] dark:bg-[#171412]/50">
            <p className="font-display text-2xl font-medium text-[#1F1916] dark:text-[#F5EFE8]">
              No matching pieces found
            </p>
            <p className="mt-2 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
              Try clearing your search term or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('All');
                onChangeSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[#1F1916] px-5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#734B30] dark:bg-[#F5EFE8] dark:text-[#0E0C0B] dark:hover:bg-[#C59B76] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const isAdded = justAddedId === product.id;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.06, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col"
                >
                  {/* Unboxed Minimalist Index & Origin Metadata */}
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-xs text-[#74655A] dark:text-[#A99B8E]">
                    <span className="font-medium tabular-nums">
                      {product.indexCode}
                    </span>
                    <span className="truncate">
                      {product.category}
                      {product.badgeText ? ` · ${product.badgeText}` : ''}
                    </span>
                  </div>

                  {/* Studio Product Plinth */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[#E4DAD0] bg-[#EFE8DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:border-[#241F1C] dark:bg-[#171412] dark:focus-visible:outline-[#C59B76] cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                        product.imageObjectPosition ?? 'object-center'
                      }`}
                    />
                  </button>

                  {/* Product Title & Tabular Price */}
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left text-base font-semibold tracking-tight text-[#1F1916] transition-colors hover:text-[#734B30] dark:text-[#F5EFE8] dark:hover:text-[#C59B76] cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <span className="shrink-0 text-[15px] font-medium tabular-nums text-[#1F1916] dark:text-[#F5EFE8]">
                      {formatMoney(product.basePriceNgn, currency)}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#6B5D52] dark:text-[#A99B8E]">
                    {product.originSpec} · {product.weightSpec}
                  </p>

                  {/* Minimalist Action Footer */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E4DAD0] pt-3.5 dark:border-[#241F1C]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="min-h-[40px] py-1.5 text-xs font-medium text-[#5C4F46] underline-offset-4 transition-colors hover:text-[#1F1916] hover:underline dark:text-[#B8AAA0] dark:hover:text-[#F5EFE8] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Select Length ({product.lengths[0].label})
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded px-3.5 py-2 text-xs font-medium transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
                        isAdded
                          ? 'bg-[#734B30] text-[#FAF7F2] dark:bg-[#C59B76] dark:text-[#0E0C0B]'
                          : 'border border-[#D8CBC0] text-[#1F1916] hover:border-[#1F1916] hover:bg-[#1F1916] hover:text-[#FAF7F2] dark:border-[#2C2521] dark:text-[#F5EFE8] dark:hover:border-[#F5EFE8] dark:hover:bg-[#F5EFE8] dark:hover:text-[#0E0C0B]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Quick Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

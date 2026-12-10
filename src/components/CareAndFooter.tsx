import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_CREST_IMAGE, CARE_RITUALS } from '../data/products';
import type { CurrencyCode, ThemeMode } from '../types';

interface CareAndFooterProps {
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode) => void;
  currency: CurrencyCode;
  onChangeCurrency: (next: CurrencyCode) => void;
  onOpenBag: () => void;
}

export function CareAndFooter({
  theme,
  onToggleTheme,
  currency,
  onChangeCurrency,
  onOpenBag,
}: CareAndFooterProps) {
  return (
    <>
      {/* 3-Step Preservation Ritual */}
      <section
        id="care"
        className="border-t border-[#E4DAD0] bg-[#FAF7F2] py-16 transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#0E0C0B] lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E4DAD0] pb-8 dark:border-[#241F1C] md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#734B30] dark:text-[#C59B76]">
                Preservation Protocol
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#1F1916] dark:text-[#F5EFE8]">
                Three steps to a 10 year lifespan
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
              Raw cuticles thrive on minimal, clean botanicals—never heavy wax
              or alcohol-dense holding sprays.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {CARE_RITUALS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-3 rounded-lg border border-[#E4DAD0] bg-[#F5EFE7]/60 p-6 dark:border-[#241F1C] dark:bg-[#151210]"
              >
                <span className="block text-xs font-medium tabular-nums text-[#734B30] dark:text-[#C59B76]">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#1F1916] dark:text-[#F5EFE8]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Closing Banner */}
      <section
        aria-label="Visit Strands Lagos Boutique Banner"
        className="border-t border-[#E4DAD0] bg-[#FAF7F2] transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#0E0C0B]"
      >
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden bg-[#171412]"
          >
            <img
              src="/src/assets/images/hero_defined_curls_1795975668113.jpg"
              alt="Strands Lagos boutique curls and warm sunlit stone atelier"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0C0B]/90 via-[#0E0C0B]/70 to-[#0E0C0B]/25"
            />

            <div className="relative z-10 mx-auto flex min-h-[503px] max-w-[1320px] flex-col justify-end gap-10 px-6 py-10 text-[#FAF7F2] sm:min-h-[582px] sm:py-12 lg:min-h-[661px] lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-16">
              <div className="max-w-2xl space-y-4">
                <p className="text-xs font-medium tracking-wide text-[#D4AE8C] sm:text-sm">
                  Shop H01.1, Novare Mall · Adeola Odeku, Victoria Island
                </p>
                <h2 className="font-display text-balance text-3xl font-medium leading-[1.06] tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-5xl">
                  Ready for custom fitting and six months of complimentary care.
                </h2>
                <p className="max-w-lg text-sm leading-relaxed text-[#E2D6C8] sm:text-[15px]">
                  Visit our Lagos showrooms Monday through Saturday or check out
                  online for same-day local dispatch and DHL worldwide delivery.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <a
                  href="#/gallery"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#FAF7F2] px-6 py-3 text-sm font-medium text-[#1F1916] transition-colors duration-150 hover:bg-[#C59B76] hover:text-[#0E0C0B] whitespace-nowrap shrink-0"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="inline-flex min-h-[48px] items-center rounded-md border border-[#FAF7F2]/45 bg-black/35 px-6 py-3 text-sm font-medium text-[#FAF7F2] backdrop-blur-sm transition-colors duration-150 hover:bg-black/65 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Bag
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DAD0] bg-[#F1EAE0] py-12 transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#0B0908]">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="flex items-start gap-4 md:col-span-5">
              <img
                src={BRAND_CREST_IMAGE}
                alt="Strands Lagos"
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded object-cover"
              />
              <div className="space-y-1.5">
                <p className="font-display text-2xl font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                  Strands Lagos
                </p>
                <p className="text-xs leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                  Shop H01.1, Novare Mall, Sangotedo, Ajah, Lagos
                  <br />
                  Monday - Saturday 09:00 - 20:00 WAT
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs md:col-span-3">
              <p className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                Navigation
              </p>
              <ul className="space-y-2 text-[#6B5D52] dark:text-[#A99B8E]">
                <li>
                  <a
                    href="#/gallery"
                    className="hover:text-[#1F1916] dark:hover:text-[#F5EFE8]"
                  >
                    Product Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#atelier"
                    className="hover:text-[#1F1916] dark:hover:text-[#F5EFE8]"
                  >
                    Lagos Atelier
                  </a>
                </li>
                <li>
                  <a
                    href="#care"
                    className="hover:text-[#1F1916] dark:hover:text-[#F5EFE8]"
                  >
                    Care Protocol
                  </a>
                </li>
                <li>
                  <a
                    href="#/returns"
                    className="hover:text-[#1F1916] dark:hover:text-[#F5EFE8]"
                  >
                    Returns &amp; Exchange Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#/shipping"
                    className="hover:text-[#1F1916] dark:hover:text-[#F5EFE8]"
                  >
                    Shipping Policy
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBag}
                    className="hover:text-[#1F1916] dark:hover:text-[#F5EFE8] cursor-pointer"
                  >
                    Shopping Bag &amp; Checkout
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-xs md:col-span-4">
              <p className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                Storefront Preferences
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onToggleTheme(theme === 'dark' ? 'light' : 'dark')
                  }
                  className="min-h-[36px] rounded border border-[#D8CBC0] px-3 py-1.5 font-medium text-[#1F1916] transition-colors hover:bg-[#FAF7F2] dark:border-[#26201D] dark:text-[#F5EFE8] dark:hover:bg-[#171412] cursor-pointer"
                >
                  Theme: {theme === 'dark' ? 'Espresso Dark' : 'Clean Nude'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeCurrency(
                      currency === 'NGN'
                        ? 'USD'
                        : currency === 'USD'
                          ? 'GBP'
                          : 'NGN'
                    )
                  }
                  className="min-h-[36px] rounded border border-[#D8CBC0] px-3 py-1.5 font-medium tabular-nums text-[#1F1916] transition-colors hover:bg-[#FAF7F2] dark:border-[#26201D] dark:text-[#F5EFE8] dark:hover:bg-[#171412] cursor-pointer"
                >
                  Currency:{' '}
                  {currency === 'NGN'
                    ? 'NGN ₦'
                    : currency === 'USD'
                      ? 'USD $'
                      : 'GBP £'}
                </button>
              </div>
              <p className="pt-2 text-[#74655A] dark:text-[#8E8074]">
                strandslagos@gmail.com
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#E4DAD0] pt-6 text-xs text-[#74655A] dark:border-[#241F1C] dark:text-[#8E8074] sm:flex-row">
            <p>© {new Date().getFullYear()} Strands Lagos. All rights reserved.</p>
            <p>Encrypted Checkout · Lagos &amp; Worldwide Delivery</p>
          </div>
        </div>
      </footer>
    </>
  );
}

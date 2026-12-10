import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from 'lucide-react';
import type { CurrencyCode, ThemeMode } from '../types';
import { HERO_CAMPAIGN_IMAGE } from '../data/products';

interface HeroProps {
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode) => void;
  currency: CurrencyCode;
  onChangeCurrency: (next: CurrencyCode) => void;
}

const TRUST_SPECS = [
  { metric: '100%', label: 'Single-Donor Raw Cuticles' },
  { metric: 'Glueless', label: 'Undetectable Swiss HD Lace' },
  { metric: '10+ Yrs', label: 'Verified Wear Lifespan' },
  { metric: 'Global Delivery', label: 'Lagos Courier & Global DHL' },
];

const HERO_LOOKS = [
  {
    id: 'look-01',
    spec: 'Featured Silhouette · 26" Raw Straight',
    title: 'Look 01 — Sunlit Bone Straight',
    image: HERO_CAMPAIGN_IMAGE,
    alt: 'Strands Lagos editorial campaign featuring sleek waist-length raw bone-straight hair in warm golden light',
  },
  {
    id: 'look-02',
    spec: 'Bouncy Volume · 18" Layered Blowout',
    title: 'Look 02 — Bouncy Silk Blowout',
    image: '/src/assets/images/hero_bouncy_blowout_1795975666160.jpg',
    alt: 'Strands Lagos editorial portrait featuring voluminous bouncy layered blowout raw virgin hair',
  },
  {
    id: 'look-03',
    spec: 'Sculpted S-Wave · 24" Body Wave',
    title: 'Look 03 — Flowing Body Wave',
    image: '/src/assets/images/hero_silky_waves_1795975666391.jpg',
    alt: 'Strands Lagos editorial portrait featuring waist-length silky body wave virgin hair in soft studio daylight',
  },
  {
    id: 'look-04',
    spec: 'Defined Ringlet · 20" Burmese Curl',
    title: 'Look 04 — Burmese Deep Curl',
    image: '/src/assets/images/hero_defined_curls_1795975668113.jpg',
    alt: 'Strands Lagos editorial portrait featuring lush defined Burmese deep curly raw virgin hair',
  },
];

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? '8%' : '-8%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-8%' : '8%',
    opacity: 0,
  }),
};

export function Hero({
  theme,
  onToggleTheme,
  currency,
  onChangeCurrency,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [[activeSlide, slideDirection], setSlideState] = useState<
    [number, number]
  >([0, 1]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.07]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const currentLook = HERO_LOOKS[activeSlide];

  const paginateSlide = (delta: number) => {
    setSlideState(([prev]) => {
      const next = (prev + delta + HERO_LOOKS.length) % HERO_LOOKS.length;
      return [next, delta];
    });
  };

  const jumpToSlide = (index: number) => {
    setSlideState(([prev]) => {
      if (index === prev) return [prev, 1];
      return [index, index > prev ? 1 : -1];
    });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative border-b border-[#E4DAD0] bg-[#FAF7F2] transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#0E0C0B]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-10 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#74655A] dark:text-[#A99B8E]">
                <span>Novare Mall, Sangotedo, Lagos</span>
                <span aria-hidden="true">·</span>
                <span>Season IV Raw Collection</span>
              </div>

              <h1 className="font-display text-balance text-[clamp(2.5rem,4.3vw,4rem)] font-medium leading-[1.06] tracking-tight text-[#1F1916] dark:text-[#F5EFE8]">
                The best raw hair strands in the world.
              </h1>

              <p className="max-w-md text-[15px] leading-relaxed text-[#5C4F46] dark:text-[#B8AAA0]">
                Single-donor raw bundles and custom-melted HD lace units crafted
                for effortless clean-girl silhouettes, tailored in Lagos and
                dispatched worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#/gallery"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-[#734B30] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-all duration-150 hover:bg-[#5E3C25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:bg-[#C59B76] dark:text-[#0E0C0B] dark:hover:bg-[#D4AE8C] dark:focus-visible:outline-[#C59B76] whitespace-nowrap shrink-0"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#atelier"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#D8CBC0] px-5 py-3 text-sm font-medium text-[#1F1916] transition-colors duration-150 hover:border-[#734B30] hover:bg-[#F1EAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:border-[#2C2521] dark:text-[#F5EFE8] dark:hover:border-[#C59B76] dark:hover:bg-[#171412] whitespace-nowrap shrink-0"
                >
                  Atelier Craft
                </a>
              </div>
            </div>

            {/* Integrated Appearance & Currency Toolbar */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DAD0] pt-6 dark:border-[#241F1C]">
              <div
                role="group"
                aria-label="Color theme"
                className="inline-flex items-center gap-1 rounded-md border border-[#E4DAD0] bg-[#F1EAE0] p-1 dark:border-[#26201D] dark:bg-[#171412]"
              >
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#26201D] text-[#F5EFE8] shadow-xs'
                      : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Espresso Dark</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    theme === 'light'
                      ? 'bg-[#FAF7F2] text-[#1F1916] shadow-xs'
                      : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clean Nude</span>
                </button>
              </div>

              <div
                role="group"
                aria-label="Currency selector"
                className="inline-flex items-center gap-1 rounded-md border border-[#E4DAD0] bg-[#F1EAE0] p-1 dark:border-[#26201D] dark:bg-[#171412]"
              >
                <button
                  type="button"
                  onClick={() => onChangeCurrency('NGN')}
                  className={`min-h-[34px] rounded px-3 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    currency === 'NGN'
                      ? 'bg-[#FAF7F2] text-[#1F1916] shadow-xs dark:bg-[#26201D] dark:text-[#F5EFE8]'
                      : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                  }`}
                >
                  NGN ₦
                </button>
                <button
                  type="button"
                  onClick={() => onChangeCurrency('USD')}
                  className={`min-h-[34px] rounded px-3 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-[#FAF7F2] text-[#1F1916] shadow-xs dark:bg-[#26201D] dark:text-[#F5EFE8]'
                      : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                  }`}
                >
                  USD $
                </button>
                <button
                  type="button"
                  onClick={() => onChangeCurrency('GBP')}
                  className={`min-h-[34px] rounded px-3 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    currency === 'GBP'
                      ? 'bg-[#FAF7F2] text-[#1F1916] shadow-xs dark:bg-[#26201D] dark:text-[#F5EFE8]'
                      : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                  }`}
                >
                  GBP £
                </button>
              </div>
            </div>
          </motion.div>

          {/* Swipeable & Clickable Parallax Campaign Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured hair texture looks"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') paginateSlide(1);
                if (e.key === 'ArrowLeft') paginateSlide(-1);
              }}
              className="group relative h-full min-h-[340px] select-none overflow-hidden rounded-lg bg-[#EAE0D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:bg-[#171412] dark:focus-visible:outline-[#C59B76] lg:min-h-[500px]"
            >
              <AnimatePresence
                initial={false}
                custom={slideDirection}
                mode="popLayout"
              >
                <motion.div
                  key={currentLook.id}
                  custom={slideDirection}
                  variants={SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50 || info.velocity.x < -300) {
                      paginateSlide(1);
                    } else if (info.offset.x > 50 || info.velocity.x > 300) {
                      paginateSlide(-1);
                    }
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <motion.img
                    src={currentLook.image}
                    alt={currentLook.alt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    style={{ scale: imageScale, y: imageY }}
                    className="h-full w-full object-cover object-center will-change-transform"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
              />

              {/* Top Carousel Controls: Slide Counter & Arrows */}
              <div className="absolute left-5 right-5 top-5 z-20 flex items-center justify-between">
                <span className="rounded bg-black/40 px-2.5 py-1 text-xs font-medium tabular-nums text-[#FAF7F2] backdrop-blur-sm">
                  0{activeSlide + 1} / 0{HERO_LOOKS.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => paginateSlide(-1)}
                    aria-label="Previous look"
                    className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#FAF7F2]/30 bg-black/40 text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => paginateSlide(1)}
                    aria-label="Next look"
                    className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#FAF7F2]/30 bg-black/40 text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Bottom Caption, Progress Bars & CTA */}
              <div className="absolute bottom-5 left-5 right-5 z-20 space-y-3.5 text-[#FAF7F2]">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#E8DDD1]">
                      {currentLook.spec}
                    </p>
                    <p className="font-display text-xl font-medium">
                      {currentLook.title}
                    </p>
                  </div>
                  <a
                    href="#/gallery"
                    className="rounded border border-[#FAF7F2]/40 bg-black/40 px-3.5 py-2 text-xs font-medium text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-black/70 whitespace-nowrap shrink-0"
                  >
                    View Piece
                  </a>
                </div>

                <div
                  role="tablist"
                  aria-label="Choose featured look"
                  className="grid grid-cols-4 gap-2"
                >
                  {HERO_LOOKS.map((look, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={look.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${look.title}`}
                        onClick={() => jumpToSlide(idx)}
                        className="group/bar py-2 text-left focus-visible:outline-none cursor-pointer"
                      >
                        <span
                          className={`block h-[2px] w-full transition-colors duration-200 ${
                            isActive
                              ? 'bg-[#FAF7F2]'
                              : 'bg-[#FAF7F2]/35 group-hover/bar:bg-[#FAF7F2]/65'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Specification Strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E4DAD0] pt-8 dark:border-[#241F1C] lg:grid-cols-4">
          {TRUST_SPECS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-2xl font-medium tabular-nums text-[#1F1916] dark:text-[#F5EFE8]">
                {item.metric}
              </p>
              <p className="text-xs text-[#6B5D52] dark:text-[#A99B8E]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

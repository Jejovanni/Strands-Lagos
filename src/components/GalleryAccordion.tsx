import { useState } from 'react';

interface AccordionSlide {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
}

const ACCORDION_SLIDES: AccordionSlide[] = [
  {
    id: 'campaign',
    index: '01',
    eyebrow: 'Season IV',
    title: 'Raw Virgin Silhouettes',
    image: '/src/assets/images/hero_strands_campaign_1795541776547.jpg',
    alt: 'Strands Lagos Season IV raw virgin hair campaign portrait',
  },
  {
    id: 'silky-waves',
    index: '02',
    eyebrow: 'Body Wave',
    title: 'Double-Drawn Fullness',
    image: '/src/assets/images/hero_silky_waves_1795975666391.jpg',
    alt: 'Flowing body wave raw virgin hair texture',
  },
  {
    id: 'defined-curls',
    index: '03',
    eyebrow: 'Deep Curl',
    title: 'Sunlit Definition',
    image: '/src/assets/images/hero_defined_curls_1795975668113.jpg',
    alt: 'Defined deep curl luxury raw hair',
  },
  {
    id: 'bouncy-blowout',
    index: '04',
    eyebrow: 'Blowout',
    title: 'Weightless Volume',
    image: '/src/assets/images/hero_bouncy_blowout_1795975666160.jpg',
    alt: 'Bouncy blowout raw human hair unit',
  },
  {
    id: 'raw-straight',
    index: '05',
    eyebrow: 'Raw Straight',
    title: 'Single-Donor Lustre',
    image: '/src/assets/images/product_raw_straight_bundle_1795541776900.jpg',
    alt: 'Raw straight hair bundle on travertine stone',
  },
  {
    id: 'hd-lace',
    index: '06',
    eyebrow: 'HD Lace',
    title: 'Undetectable Melt',
    image: '/src/assets/images/product_body_wave_wig_1795541777760.jpg',
    alt: 'HD lace body wave unit in studio lighting',
  },
  {
    id: 'atelier-craft',
    index: '07',
    eyebrow: 'Lagos Atelier',
    title: 'Hand-Inspected Craft',
    image: '/src/assets/images/atelier_lagos_craft_1795541778397.jpg',
    alt: 'Strands Lagos atelier craftsmanship and hair inspection',
  },
];

export function GalleryAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mt-8">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#734B30] dark:text-[#C59B76]">
        Featured
      </p>
      <div
        aria-label="Featured texture lookbook accordion"
        className="flex h-[540px] w-full flex-col gap-2 overflow-hidden sm:h-[420px] sm:flex-row lg:h-[480px]"
      >
      {ACCORDION_SLIDES.map((slide, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            aria-expanded={isActive}
            className={`group relative overflow-hidden rounded-lg border border-[#E4DAD0] bg-[#171412] text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:border-[#241F1C] dark:focus-visible:outline-[#C59B76] cursor-pointer ${
              isActive ? 'flex-[4.5]' : 'flex-[0.85] hover:flex-[1.15]'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
                isActive ? 'scale-100' : 'scale-105 grayscale-[25%]'
              }`}
            />

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? 'bg-gradient-to-t from-[#0E0C0B]/85 via-[#0E0C0B]/20 to-transparent opacity-100'
                  : 'bg-[#0E0C0B]/50 opacity-90 group-hover:opacity-70'
              }`}
            />

            {/* Index Badge */}
            <span
              className={`absolute left-3.5 top-3.5 text-[11px] font-medium tracking-[0.2em] transition-colors duration-300 ${
                isActive ? 'text-[#D4AE8C]' : 'text-[#FAF7F2]/75'
              }`}
            >
              {slide.index}
            </span>

            {/* Expanded Editorial Caption */}
            <div
              className={`absolute inset-x-0 bottom-0 p-5 transition-all duration-500 ${
                isActive
                  ? 'translate-y-0 opacity-100'
                  : 'pointer-events-none translate-y-3 opacity-0'
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4AE8C]">
                {slide.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-xl font-medium tracking-tight text-[#FAF7F2] sm:text-2xl">
                {slide.title}
              </h3>
            </div>
          </button>
        );
      })}
      </div>
    </div>
  );
}

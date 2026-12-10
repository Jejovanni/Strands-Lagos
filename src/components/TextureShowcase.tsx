import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory } from '../types';
import { HERO_CAMPAIGN_IMAGE } from '../data/products';

interface TextureShowcaseProps {
  onExploreTexture: (category: ProductCategory, query: string) => void;
}

const TEXTURE_EDITS: {
  index: string;
  origin: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  category: ProductCategory;
  query: string;
}[] = [
  {
    index: '01',
    origin: 'Single-Donor Cambodian · Glass Finish',
    title: 'Bone Straight',
    summary:
      'Sleek, fluid drape with zero silicone coating. Holds a mirror-press finish through coastal humidity.',
    image: HERO_CAMPAIGN_IMAGE,
    alt: 'Sleek glass-finish Bone Straight hair silhouette',
    category: 'All',
    query: 'Straight',
  },
  {
    index: '02',
    origin: '13×4 & 5×5 Swiss HD · Layered Bounce',
    title: 'Bouncy Blowout & Wave',
    summary:
      'Soft sculpted volume designed for effortless roller curls, layered movement, and bare-skin lace melts.',
    image: '/src/assets/images/hero_bouncy_blowout_1795975666160.jpg',
    alt: 'Voluminous Bouncy Blowout virgin hair texture',
    category: 'HD Lace Units',
    query: '',
  },
  {
    index: '03',
    origin: 'Single-Donor Burmese · High Elasticity',
    title: 'Burmese Deep Curl',
    summary:
      'Springy, defined ringlets that revive instantly with water mist and cold-pressed botanical serum.',
    image: '/src/assets/images/hero_defined_curls_1795975668113.jpg',
    alt: 'Defined Burmese Deep Curl virgin hair texture',
    category: 'All',
    query: 'Curl',
  },
];

export function TextureShowcase({ onExploreTexture }: TextureShowcaseProps) {
  return (
    <section
      id="textures"
      aria-label="Texture & Silhouette Guide"
      className="border-b border-[#E4DAD0] bg-[#FAF7F2] py-16 transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#0E0C0B] lg:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4DAD0] pb-8 dark:border-[#241F1C] md:flex-row md:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-wide text-[#734B30] dark:text-[#C59B76]">
              Texture Architecture
            </p>
            <h2 className="font-display text-balance text-3xl font-medium tracking-tight text-[#1F1916] dark:text-[#F5EFE8]">
              Select your signature strand movement
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
            Choose a raw texture below to filter matching bundles and glueless
            units in the Season IV archive.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEXTURE_EDITS.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between"
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2 text-xs text-[#74655A] dark:text-[#A99B8E]">
                  <span className="font-medium tabular-nums">{item.index}</span>
                  <span className="truncate">{item.origin}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onExploreTexture(item.category, item.query)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[#E4DAD0] bg-[#EFE8DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:border-[#241F1C] dark:bg-[#171412] dark:focus-visible:outline-[#C59B76] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-[#1F1916] dark:text-[#F5EFE8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E4DAD0] pt-3.5 dark:border-[#241F1C]">
                <button
                  type="button"
                  onClick={() => onExploreTexture(item.category, item.query)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#734B30] transition-colors hover:text-[#1F1916] dark:text-[#C59B76] dark:hover:text-[#F5EFE8] whitespace-nowrap cursor-pointer"
                >
                  <span>Filter {item.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ATELIER_CRAFT_IMAGE,
  ATELIER_PILLARS,
  BRAND_CREST_IMAGE,
} from '../data/products';

export function AtelierSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="border-t border-[#E4DAD0] bg-[#F5EFE7] py-16 transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#13100E] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Craft Photography & Brand Emblem */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#E4DAD0] dark:bg-[#1B1715]">
              <motion.img
                src={ATELIER_CRAFT_IMAGE}
                alt="Hand-tied HD lace closure and brushed brass comb inside the sunlit Strands Lagos atelier"
                referrerPolicy="no-referrer"
                style={{ y: mediaY }}
                className="h-[108%] w-full object-cover will-change-transform"
              />
            </div>

            <div className="flex items-center gap-5 rounded-lg border border-[#E4DAD0] bg-[#FAF7F2] p-4 dark:border-[#26201D] dark:bg-[#171412]">
              <img
                src={BRAND_CREST_IMAGE}
                alt="Strands Lagos official monogram emblem"
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded object-cover"
              />
              <div className="min-w-0">
                <p className="font-display text-lg font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                  The Strands Lagos Guaranty
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                  Every order is shipped with love from our atelier in Adeola
                  Odeku, Victoria Island. All our units come with free styling
                  and maintenance once a month, for six months.
                </p>
              </div>
            </div>
          </div>

          {/* Craftsmanship Narrative & Client Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-wide text-[#734B30] dark:text-[#C59B76]">
                  Lagos Studio Standards
                </p>
                <h2 className="font-display text-balance text-3xl font-medium tracking-tight text-[#1F1916] dark:text-[#F5EFE8] lg:text-4xl">
                  Built for Lagos humidity, understated enough for everyday skin.
                </h2>
                <p className="max-w-xl text-[15px] leading-relaxed text-[#5C4F46] dark:text-[#B8AAA0]">
                  We reject over-processed, coated fibers that stiffen after two
                  washes. Each Strands Lagos weft is vetted by hand for natural
                  denier, balanced fullness, and true skin-tone lace melting.
                </p>
              </div>

              <div className="divide-y divide-[#E4DAD0] border-y border-[#E4DAD0] dark:divide-[#241F1C] dark:border-[#241F1C]">
                {ATELIER_PILLARS.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="text-xs font-medium tabular-nums text-[#734B30] dark:text-[#C59B76] sm:col-span-2">
                      {pillar.num}
                    </span>
                    <div className="space-y-1.5 sm:col-span-10">
                      <h3 className="text-base font-semibold text-[#1F1916] dark:text-[#F5EFE8]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributable Client Proof Adjacent to Claims */}
            <figure className="mt-10 rounded-lg border border-[#E4DAD0] bg-[#FAF7F2] p-6 dark:border-[#26201D] dark:bg-[#171412]">
              <blockquote className="font-display text-xl italic leading-relaxed text-[#1F1916] dark:text-[#F5EFE8]">
                &ldquo;After three years of switching between coated bundles
                that matted in Lekki humidity, my 22&quot; Lagos Bone Straight
                unit still moves like silk after fourteen washes and zero edge
                glue.&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#6B5D52] dark:text-[#A99B8E]">
                <span className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                  Toluwani Adesanya
                </span>
                <span aria-hidden="true">·</span>
                <span>Creative Director, Studio Adesanya (Ikoyi, Lagos)</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

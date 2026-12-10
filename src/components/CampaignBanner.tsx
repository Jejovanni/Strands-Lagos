import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import type { CurrencyCode } from '../types';
import { FREE_SHIPPING_THRESHOLD_NGN } from '../data/products';
import { formatMoney } from '../utils/format';

interface CampaignBannerProps {
  currency: CurrencyCode;
}

export function CampaignBanner({ currency }: CampaignBannerProps) {
  const bannerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0]);

  return (
    <section
      ref={bannerRef}
      aria-label="Season IV Campaign Banner"
      className="border-b border-[#E4DAD0] bg-[#F5EFE7] transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#13100E]"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden bg-[#171412]"
        >
          <div className="relative min-h-[397px] sm:min-h-[450px] lg:min-h-[503px]">
            <motion.img
              src="/src/assets/images/hero_silky_waves_1795975666391.jpg"
              alt="Strands Lagos flowing body wave raw virgin hair campaign"
              referrerPolicy="no-referrer"
              style={{ scale: bgScale }}
              className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0C0B]/88 via-[#0E0C0B]/60 to-[#0E0C0B]/20"
            />

            <div className="relative z-10 mx-auto flex min-h-[397px] max-w-[1320px] flex-col justify-between px-6 py-8 text-[#FAF7F2] sm:min-h-[450px] sm:py-10 lg:min-h-[503px] lg:px-10 lg:py-12">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#E4D7C8]">
                <span>Novare Mall, Sangotedo · Adeola Odeku, VI</span>
                <span className="tabular-nums">
                  Complimentary Express Shipping over{' '}
                  {formatMoney(FREE_SHIPPING_THRESHOLD_NGN, currency)}
                </span>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-xl space-y-3">
                  <h2 className="font-display text-balance text-3xl font-medium leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-[2.75rem]">
                    Double-drawn fullness, melted to disappear on bare skin.
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-[#E2D6C8]">
                    Every unit includes six months of complimentary monthly
                    styling and hydration care at our Lagos ateliers.
                  </p>
                </div>

                <a
                  href="#/gallery"
                  className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-md border border-[#FAF7F2]/40 bg-[#FAF7F2] px-5 py-2.5 text-xs font-medium text-[#1F1916] transition-all duration-150 hover:bg-[#C59B76] hover:border-[#C59B76] hover:text-[#0E0C0B] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span>Shop the Archive</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

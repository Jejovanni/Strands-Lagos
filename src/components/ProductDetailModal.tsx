import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import type { CurrencyCode, HairProduct } from '../types';
import { formatMoney } from '../utils/format';

interface ProductDetailModalProps {
  product: HairProduct | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToBag: (
    product: HairProduct,
    selectedLength: string,
    selectedVariant: string,
    unitPriceNgn: number
  ) => void;
}

export function ProductDetailModal({
  product,
  currency,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedLengthIdx, setSelectedLengthIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [addedConfirm, setAddedConfirm] = useState(false);

  useEffect(() => {
    setSelectedLengthIdx(0);
    setSelectedVariantIdx(0);
    setAddedConfirm(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const currentLength =
    product?.lengths[selectedLengthIdx] ?? product?.lengths[0];
  const currentVariant =
    product?.capOrWeftOptions[selectedVariantIdx] ??
    product?.capOrWeftOptions[0];
  const computedPriceNgn =
    product && currentLength
      ? product.basePriceNgn + currentLength.priceDeltaNgn
      : 0;

  const handleAdd = () => {
    if (!product || !currentLength || !currentVariant) return;
    onAddToBag(
      product,
      currentLength.label,
      currentVariant,
      computedPriceNgn
    );
    setAddedConfirm(true);
    window.setTimeout(() => setAddedConfirm(false), 1400);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          key={product.id}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-modal-title"
        >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#E4DAD0] bg-[#FAF7F2] shadow-2xl dark:border-[#26201D] dark:bg-[#12100E]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DAD0] bg-[#FAF7F2]/90 text-[#1F1916] transition-colors hover:bg-[#F1EAE0] dark:border-[#26201D] dark:bg-[#171412]/90 dark:text-[#F5EFE8] dark:hover:bg-[#241F1C] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sticky Left Studio Gallery */}
            <div className="bg-[#EFE8DF] p-6 dark:bg-[#171412] lg:col-span-6 lg:p-8">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-[#E4DAD0] dark:bg-[#211D1A]">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${
                    product.imageObjectPosition ?? 'object-center'
                  }`}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#DCD0C3] pt-5 dark:border-[#26201D]">
                <div>
                  <p className="text-xs text-[#74655A] dark:text-[#A99B8E]">
                    Weight &amp; Density
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                    {product.weightSpec}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#74655A] dark:text-[#A99B8E]">
                    Verified Lifespan
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                    {product.lifespan}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:p-8">
              <div className="space-y-6">
                <div className="pr-10">
                  <p className="text-xs text-[#74655A] dark:text-[#A99B8E]">
                    {product.indexCode} · {product.category} ·{' '}
                    {product.textureNote}
                  </p>
                  <h2
                    id="pdp-modal-title"
                    className="mt-2 font-display text-2xl font-medium tracking-tight text-[#1F1916] dark:text-[#F5EFE8] lg:text-3xl"
                  >
                    {product.name}
                  </h2>
                  <p className="mt-2 text-xl font-medium tabular-nums text-[#734B30] dark:text-[#C59B76]">
                    {formatMoney(computedPriceNgn, currency)}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#5C4F46] dark:text-[#B8AAA0]">
                  {product.description}
                </p>

                {/* Length Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                      Select Length
                    </span>
                    <span className="text-[#74655A] dark:text-[#A99B8E]">
                      {currentLength?.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.lengths.map((len, idx) => {
                      const active = idx === selectedLengthIdx;
                      return (
                        <button
                          key={len.label}
                          type="button"
                          onClick={() => setSelectedLengthIdx(idx)}
                          className={`min-h-[40px] rounded border px-3.5 py-2 text-xs font-medium tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'border-[#734B30] bg-[#734B30] text-[#FAF7F2] dark:border-[#C59B76] dark:bg-[#C59B76] dark:text-[#0E0C0B]'
                              : 'border-[#DCD0C3] bg-transparent text-[#1F1916] hover:border-[#734B30] dark:border-[#2C2521] dark:text-[#F5EFE8] dark:hover:border-[#C59B76]'
                          }`}
                        >
                          {len.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cap / Weft Variant Selector */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                    Finish &amp; Construction
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.capOrWeftOptions.map((option, idx) => {
                      const active = idx === selectedVariantIdx;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedVariantIdx(idx)}
                          className={`min-h-[40px] rounded border px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'border-[#1F1916] bg-[#1F1916] text-[#FAF7F2] dark:border-[#F5EFE8] dark:bg-[#F5EFE8] dark:text-[#0E0C0B]'
                              : 'border-[#DCD0C3] bg-transparent text-[#5C4F46] hover:border-[#1F1916] dark:border-[#2C2521] dark:text-[#B8AAA0] dark:hover:border-[#F5EFE8]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Atelier Specifications */}
                <ul className="space-y-2 border-t border-[#E4DAD0] pt-4 text-xs leading-relaxed text-[#5C4F46] dark:border-[#241F1C] dark:text-[#A99B8E]">
                  {product.craftDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#734B30] dark:text-[#C59B76]">
                        ·
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Add to Bag CTA */}
              <div className="mt-8 border-t border-[#E4DAD0] pt-5 dark:border-[#241F1C]">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#734B30] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-all duration-150 hover:bg-[#5E3C25] active:scale-[0.99] dark:bg-[#C59B76] dark:text-[#0E0C0B] dark:hover:bg-[#D4AE8C] cursor-pointer"
                >
                  {addedConfirm ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Bag — {formatMoney(computedPriceNgn, currency)}</span>
                    </>
                  ) : (
                    <span>
                      Add to Bag — {formatMoney(computedPriceNgn, currency)}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

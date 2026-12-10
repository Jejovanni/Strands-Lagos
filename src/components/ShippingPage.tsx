import { Clock, Globe, Receipt, PenTool } from 'lucide-react';

interface ShippingPageProps {
  onBackHome: () => void;
}

const SHIPPING_SECTIONS = [
  {
    icon: Clock,
    title: 'Order Processing',
    body: 'Orders are processed within 3 to 5 business days prior to dispatch. Each piece undergoes a final quality inspection at our Lagos atelier before leaving our facility.',
  },
  {
    icon: Globe,
    title: 'Shipping Charges',
    body: 'United States orders are shipped at a flat rate of $25 USD per order. Domestic Lagos courier and worldwide DHL Express rates are calculated at checkout.',
  },
  {
    icon: Receipt,
    title: 'International Duties & Taxes',
    body: 'For international shipments, any applicable import duties, customs fees, and local taxes are assessed by the destination country and collected upon delivery.',
  },
  {
    icon: PenTool,
    title: 'Delivery & Signature Requirements',
    body: 'All packages are dispatched with required delivery confirmation and must be signed for upon receipt. Please ensure someone is available at the shipping address to sign for your parcel.',
  },
];

export function ShippingPage({ onBackHome }: ShippingPageProps) {
  return (
    <section className="pt-20 pb-24 sm:pt-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Back to Home */}
        <div className="pt-4 pb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#6B5D52] transition-colors hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8] cursor-pointer"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Home</span>
          </button>
        </div>

        {/* Editorial Header */}
        <div className="max-w-2xl pb-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#734B30] dark:text-[#C59B76]">
            Dispatch &amp; Delivery
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light tracking-tight text-[#1F1916] sm:text-5xl dark:text-[#F5EFE8]">
            Shipping Policy
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
            Please review our processing timelines, shipping rates, and
            signature requirements prior to placing your order.
          </p>
        </div>

        {/* Policy Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SHIPPING_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.title}
                className="rounded-xl border border-[#E4DAD0] bg-[#FFFFFF] p-7 dark:border-[#241F1C] dark:bg-[#161210]"
              >
                <div className="flex items-start gap-4">
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-2xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                      {section.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Concierge CTA */}
        <div className="mt-12 rounded-xl border border-[#E4DAD0] bg-[#F3ECE4]/60 p-7 sm:flex sm:items-center sm:justify-between sm:p-9 dark:border-[#241F1C] dark:bg-[#161210]">
          <div className="max-w-xl">
            <h3 className="font-serif text-2xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
              Questions about your shipment?
            </h3>
            <p className="mt-1.5 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
              Contact our Lagos concierge with your order number for tracking
              updates or delivery assistance.
            </p>
          </div>
          <a
            href="#/contact"
            className="mt-5 inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[#1F1916] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-all duration-150 hover:bg-[#734B30] dark:bg-[#F5EFE8] dark:text-[#0E0C0B] dark:hover:bg-[#C59B76] sm:mt-0"
          >
            Contact Concierge
          </a>
        </div>
      </div>
    </section>
  );
}

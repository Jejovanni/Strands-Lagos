import { ShieldCheck, Sparkles, Clock, RefreshCw, PackageX } from 'lucide-react';

interface ReturnsPageProps {
  onBackHome: () => void;
}

const POLICY_SECTIONS = [
  {
    icon: ShieldCheck,
    title: 'Final Sale & Hygiene Standard',
    body: 'Out of respect for client hygiene and the bespoke nature of 100% unprocessed raw human hair, all completed orders at Strands Lagos are final sale. Monetary refunds are not offered under any circumstances.',
  },
  {
    icon: Sparkles,
    title: 'HD Lace & Custom Units',
    body: 'Our HD lace closures, frontals, and custom-ventilated units are crafted from ultra-fine, delicate lace. For this reason, lace products cannot be returned, exchanged, or replaced once they leave our atelier.',
  },
  {
    icon: Clock,
    title: 'Order Modifications & Cancellations',
    body: 'To ensure speedy dispatch, order processing begins immediately upon confirmation. We are unable to cancel orders or modify items, lengths, shipping methods, or delivery addresses after checkout.',
  },
  {
    icon: RefreshCw,
    title: 'Store Credit for Eligible Returns',
    body: 'In the rare event a return is approved for an unaltered, unworn bundle in its original sealed packaging, Strands Lagos issues store credit rather than a cash or card refund. All return requests must be initiated within 7 days of delivery.',
  },
  {
    icon: PackageX,
    title: 'Undeliverable & Return-to-Sender Parcels',
    body: 'Parcels returned to our facility due to an incomplete or incorrect address, or after repeated failed delivery signature attempts, may incur a restocking fee in addition to any carrier return or re-dispatch charges.',
  },
];

export function ReturnsPage({ onBackHome }: ReturnsPageProps) {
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
            Atelier Policies
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light tracking-tight text-[#1F1916] sm:text-5xl dark:text-[#F5EFE8]">
            Returns &amp; Exchange Policy
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
            Every Strands Lagos piece is inspected by hand before dispatch. Please
            review our return, exchange, and order-modification guidelines prior
            to completing your purchase.
          </p>
        </div>

        {/* Policy Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {POLICY_SECTIONS.map((section) => {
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
              Need assistance with an order?
            </h3>
            <p className="mt-1.5 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
              Reach out to our Lagos concierge within 7 days of receiving your
              parcel with your order number and photos of the unopened packaging.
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

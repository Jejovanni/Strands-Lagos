import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  onBackHome: () => void;
}

export function ContactPage({ onBackHome }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Private Fitting & Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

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
            Private Concierge &amp; Atelier
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light tracking-tight text-[#1F1916] sm:text-5xl dark:text-[#F5EFE8]">
            Contact Strands Lagos
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
            Whether you are booking a private HD lace fitting in Victoria Island,
            requesting custom colour-matching, or tracking an international
            express dispatch, our concierge is at your service.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Atelier Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-xl border border-[#E4DAD0] bg-[#FFFFFF] p-7 dark:border-[#241F1C] dark:bg-[#161210]">
              <h2 className="font-serif text-2xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                Lagos Flagship Atelier
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                Private appointments are available Tuesday through Saturday.
                Walk-ins are welcomed for bundle and care-kit pickups.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1F1916] dark:text-[#F5EFE8]">
                      Studio Address
                    </p>
                    <p className="mt-1 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
                      14 Adeola Odeku Street, Victoria Island, Lagos, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1F1916] dark:text-[#F5EFE8]">
                      Concierge &amp; WhatsApp
                    </p>
                    <p className="mt-1 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
                      +234 (0) 800 787 2637
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1F1916] dark:text-[#F5EFE8]">
                      Direct Email
                    </p>
                    <p className="mt-1 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
                      concierge@strandslagos.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1F1916] dark:text-[#F5EFE8]">
                      Atelier Hours
                    </p>
                    <p className="mt-1 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
                      Tue – Sat: 10:00 AM – 6:30 PM WAT
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E4DAD0] bg-[#FFFFFF] p-7 sm:p-10 dark:border-[#241F1C] dark:bg-[#161210]">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-serif text-2xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                    Inquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                    Thank you, {name}. Our Lagos concierge will respond to{' '}
                    <span className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                      {email}
                    </span>{' '}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-8 inline-flex items-center justify-center rounded-md border border-[#E4DAD0] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1F1916] transition-colors hover:border-[#734B30] dark:border-[#241F1C] dark:text-[#F5EFE8] dark:hover:border-[#C59B76] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-serif text-2xl font-light text-[#1F1916] dark:text-[#F5EFE8]">
                      Send a Note
                    </h2>
                    <p className="mt-1 text-sm text-[#6B5D52] dark:text-[#A99B8E]">
                      Share your preferred texture, length, or appointment date.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-[0.14em] text-[#6B5D52] dark:text-[#A99B8E]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adaeze Okafor"
                        className="mt-2 w-full rounded-md border border-[#E4DAD0] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1916] placeholder-[#9B8B7E] transition-colors focus:border-[#734B30] focus:outline-none dark:border-[#241F1C] dark:bg-[#0E0C0B] dark:text-[#F5EFE8] dark:placeholder-[#6B5D52] dark:focus:border-[#C59B76]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium uppercase tracking-[0.14em] text-[#6B5D52] dark:text-[#A99B8E]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-md border border-[#E4DAD0] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1916] placeholder-[#9B8B7E] transition-colors focus:border-[#734B30] focus:outline-none dark:border-[#241F1C] dark:bg-[#0E0C0B] dark:text-[#F5EFE8] dark:placeholder-[#6B5D52] dark:focus:border-[#C59B76]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#6B5D52] dark:text-[#A99B8E]"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full rounded-md border border-[#E4DAD0] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1916] transition-colors focus:border-[#734B30] focus:outline-none dark:border-[#241F1C] dark:bg-[#0E0C0B] dark:text-[#F5EFE8] dark:focus:border-[#C59B76]"
                    >
                      <option value="Private Fitting & Consultation">
                        Private Fitting &amp; Consultation
                      </option>
                      <option value="Custom Wig / Colour Order">
                        Custom Wig / Colour Order
                      </option>
                      <option value="Order Status & International Dispatch">
                        Order Status &amp; International Dispatch
                      </option>
                      <option value="Wholesale & Bridal">
                        Wholesale &amp; Bridal
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#6B5D52] dark:text-[#A99B8E]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how we can assist you..."
                      className="mt-2 w-full rounded-md border border-[#E4DAD0] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1916] placeholder-[#9B8B7E] transition-colors focus:border-[#734B30] focus:outline-none dark:border-[#241F1C] dark:bg-[#0E0C0B] dark:text-[#F5EFE8] dark:placeholder-[#6B5D52] dark:focus:border-[#C59B76]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1F1916] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-all duration-150 hover:bg-[#734B30] active:scale-[0.99] dark:bg-[#F5EFE8] dark:text-[#0E0C0B] dark:hover:bg-[#C59B76] cursor-pointer sm:w-auto"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

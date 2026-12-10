import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type {
  CartItem,
  CurrencyCode,
  DeliveryTier,
  OrderReceipt,
  PaymentMethod,
} from '../types';
import {
  BRAND_CREST_IMAGE,
  DHL_EXPRESS_FEE_NGN,
  FREE_SHIPPING_THRESHOLD_NGN,
  LAGOS_COURIER_FEE_NGN,
} from '../data/products';
import {
  formatCardNumber,
  formatExpiry,
  formatMoney,
} from '../utils/format';

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearBag: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CheckoutDrawer({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: CheckoutDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [deliveryTier, setDeliveryTier] =
    useState<DeliveryTier>('lagos-same-day');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [cityState, setCityState] = useState('Victoria Island, Lagos');
  const [postalCode, setPostalCode] = useState('101241');

  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [transferSender, setTransferSender] = useState('');

  const [formError, setFormError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [items.length, step]);

  const subtotalNgn = items.reduce(
    (sum, item) => sum + item.unitPriceNgn * item.quantity,
    0
  );

  const qualifiesFreeShipping = subtotalNgn >= FREE_SHIPPING_THRESHOLD_NGN;
  const baseShippingNgn =
    deliveryTier === 'lagos-same-day'
      ? LAGOS_COURIER_FEE_NGN
      : DHL_EXPRESS_FEE_NGN;
  const shippingNgn =
    items.length === 0 || qualifiesFreeShipping ? 0 : baseShippingNgn;
  const totalNgn = subtotalNgn + shippingNgn;
  const progressRatio = Math.min(1, subtotalNgn / FREE_SHIPPING_THRESHOLD_NGN);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !street.trim() || !cityState.trim()) {
      setFormError('Please complete all required shipping and contact fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address for your order receipt.');
      return;
    }

    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\s/g, '');
      if (!cardName.trim() || digits.length < 15 || cardExpiry.length < 5 || cardCvc.length < 3) {
        setFormError('Please enter a valid card number, expiry (MM/YY), and security code.');
        return;
      }
    }

    if (paymentMethod === 'transfer' && !transferSender.trim()) {
      setFormError('Please enter the sender account name for instant bank reconciliation.');
      return;
    }

    setIsProcessing(true);

    window.setTimeout(() => {
      const orderNum = `SL-${Math.floor(1000 + Math.random() * 9000)}`;
      const paymentLabel =
        paymentMethod === 'card'
          ? `Card ending in ${cardNumber.replace(/\s/g, '').slice(-4)}`
          : paymentMethod === 'transfer'
            ? `Bank Transfer (${transferSender.trim()})`
            : 'Pay on Delivery (POS / Cash Verified)';

      const deliveryLabel =
        deliveryTier === 'lagos-same-day'
          ? 'Lagos Same-Day Courier (2–5 hrs)'
          : 'DHL Express International (2–4 business days)';

      setReceipt({
        orderNumber: orderNum,
        createdAt: new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        customerName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        addressSummary: `${street.trim()}, ${cityState.trim()}${postalCode ? ` ${postalCode.trim()}` : ''}`,
        deliveryLabel,
        paymentLabel,
        items: [...items],
        subtotalNgn,
        shippingNgn,
        totalNgn,
        currency,
      });

      setIsProcessing(false);
      onClearBag();
      setStep('confirmed');
    }, 900);
  };

  const handleCloseAndReset = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag and secure checkout"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleCloseAndReset}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E4DAD0] bg-[#FAF7F2] text-[#1F1916] shadow-2xl dark:border-[#26201D] dark:bg-[#110F0D] dark:text-[#F5EFE8]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#E4DAD0] px-6 py-4 dark:border-[#241F1C]">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setStep('bag');
                    }}
                    aria-label="Back to shopping bag"
                    className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E4DAD0] hover:bg-[#F1EAE0] dark:border-[#26201D] dark:hover:bg-[#1A1614] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <div>
                  <h2 className="font-display text-2xl font-medium tracking-tight">
                    {step === 'bag'
                      ? 'Your Bag'
                      : step === 'checkout'
                        ? 'Secure Checkout'
                        : 'Order Confirmed'}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseAndReset}
                aria-label="Close bag drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DAD0] hover:bg-[#F1EAE0] dark:border-[#26201D] dark:hover:bg-[#1A1614] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Step 1: Shopping Bag */}
            {step === 'bag' && (
              <>
                <div className="border-b border-[#E4DAD0] bg-[#F5EFE7] px-6 py-3.5 dark:border-[#241F1C] dark:bg-[#161311]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#5C4F46] dark:text-[#B8AAA0]">
                      {qualifiesFreeShipping
                        ? 'Complimentary Express Delivery unlocked'
                        : `Add ${formatMoney(
                            FREE_SHIPPING_THRESHOLD_NGN - subtotalNgn,
                            currency
                          )} for complimentary express shipping`}
                    </span>
                    <span className="font-medium tabular-nums">
                      {Math.round(progressRatio * 100)}%
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#E0D4C8] dark:bg-[#26201D]">
                    <div
                      className="h-full origin-left bg-[#734B30] transition-transform duration-300 dark:bg-[#C59B76]"
                      style={{ transform: `scaleX(${progressRatio})` }}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-6">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                      <p className="font-display text-2xl font-medium">
                        Your bag is currently empty
                      </p>
                      <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                        Explore our raw single-donor bundles and glueless HD
                        lace units crafted in Victoria Island.
                      </p>
                      <a
                        href="#/gallery"
                        onClick={onClose}
                        className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-[#734B30] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#5E3C25] dark:bg-[#C59B76] dark:text-[#0E0C0B] dark:hover:bg-[#D4AE8C]"
                      >
                        Browse Gallery
                      </a>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#E4DAD0] dark:divide-[#241F1C]">
                      {items.map((item) => (
                        <li
                          key={item.cartKey}
                          className="flex gap-4 py-5 first:pt-0"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-24 w-24 shrink-0 rounded-md border border-[#E4DAD0] object-cover dark:border-[#26201D]"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold leading-snug">
                                  {item.name}
                                </p>
                                <p className="mt-1 text-xs text-[#6B5D52] dark:text-[#A99B8E]">
                                  {item.selectedLength} · {item.selectedVariant}
                                </p>
                              </div>
                              <p className="text-sm font-medium tabular-nums">
                                {formatMoney(
                                  item.unitPriceNgn * item.quantity,
                                  currency
                                )}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded border border-[#DCD0C3] dark:border-[#26201D]">
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  onClick={() =>
                                    onUpdateQuantity(item.cartKey, -1)
                                  }
                                  className="inline-flex h-8 w-8 items-center justify-center hover:bg-[#F1EAE0] dark:hover:bg-[#1A1614] cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" aria-hidden="true" />
                                </button>
                                <span className="min-w-[2rem] text-center text-xs font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity of ${item.name}`}
                                  onClick={() =>
                                    onUpdateQuantity(item.cartKey, 1)
                                  }
                                  className="inline-flex h-8 w-8 items-center justify-center hover:bg-[#F1EAE0] dark:hover:bg-[#1A1614] cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.cartKey)}
                                aria-label={`Remove ${item.name}`}
                                className="inline-flex min-h-[36px] items-center gap-1 px-2 text-xs text-[#74655A] transition-colors hover:text-[#B91C1C] dark:text-[#A99B8E] dark:hover:text-[#F87171] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="border-t border-[#E4DAD0] bg-[#F5EFE7] px-6 py-5 dark:border-[#241F1C] dark:bg-[#151210]">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#6B5D52] dark:text-[#A99B8E]">
                        Subtotal
                      </span>
                      <span className="text-base font-semibold tabular-nums">
                        {formatMoney(subtotalNgn, currency)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#74655A] dark:text-[#8E8074]">
                      Lagos dispatch &amp; DHL Express calculated at next step.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#734B30] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#5E3C25] dark:bg-[#C59B76] dark:text-[#0E0C0B] dark:hover:bg-[#D4AE8C] cursor-pointer"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Proceed to Secure Checkout</span>
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Secure Checkout Form */}
            {step === 'checkout' && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="flex flex-1 flex-col overflow-hidden"
                noValidate
              >
                <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                  <div className="flex items-center gap-2 rounded-md border border-[#E4DAD0] bg-[#F5EFE7] px-3.5 py-2.5 text-xs text-[#5C4F46] dark:border-[#26201D] dark:bg-[#171412] dark:text-[#B8AAA0]">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                      aria-hidden="true"
                    />
                    <span>
                      256-bit TLS encrypted checkout · Verified Lagos &amp;
                      global dispatch
                    </span>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 px-3.5 py-3 text-xs text-red-900 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-200"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Delivery Option */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-medium">
                      Delivery Method
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryTier('lagos-same-day')}
                        className={`flex flex-col items-start rounded-md border p-3 text-left text-xs transition-colors cursor-pointer ${
                          deliveryTier === 'lagos-same-day'
                            ? 'border-[#734B30] bg-[#F1EAE0] dark:border-[#C59B76] dark:bg-[#1B1715]'
                            : 'border-[#E4DAD0] hover:border-[#734B30] dark:border-[#26201D] dark:hover:border-[#C59B76]'
                        }`}
                      >
                        <span className="font-medium">Lagos Same-Day</span>
                        <span className="mt-0.5 tabular-nums text-[#6B5D52] dark:text-[#A99B8E]">
                          {qualifiesFreeShipping
                            ? 'Complimentary'
                            : formatMoney(LAGOS_COURIER_FEE_NGN, currency)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeliveryTier('dhl-express')}
                        className={`flex flex-col items-start rounded-md border p-3 text-left text-xs transition-colors cursor-pointer ${
                          deliveryTier === 'dhl-express'
                            ? 'border-[#734B30] bg-[#F1EAE0] dark:border-[#C59B76] dark:bg-[#1B1715]'
                            : 'border-[#E4DAD0] hover:border-[#734B30] dark:border-[#26201D] dark:hover:border-[#C59B76]'
                        }`}
                      >
                        <span className="font-medium">DHL Global Express</span>
                        <span className="mt-0.5 tabular-nums text-[#6B5D52] dark:text-[#A99B8E]">
                          {qualifiesFreeShipping
                            ? 'Complimentary'
                            : formatMoney(DHL_EXPRESS_FEE_NGN, currency)}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Contact & Shipping Details */}
                  <div className="space-y-3">
                    <span className="block text-xs font-medium">
                      Client &amp; Shipping Information
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="min-h-[42px] w-full rounded-md border border-[#DCD0C3] bg-transparent px-3.5 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
                    />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address *"
                        className="min-h-[42px] w-full rounded-md border border-[#DCD0C3] bg-transparent px-3.5 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone (+234...) *"
                        className="min-h-[42px] w-full rounded-md border border-[#DCD0C3] bg-transparent px-3.5 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Street Address / Estate *"
                      className="min-h-[42px] w-full rounded-md border border-[#DCD0C3] bg-transparent px-3.5 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="City / State *"
                        className="min-h-[42px] w-full rounded-md border border-[#DCD0C3] bg-transparent px-3.5 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
                      />
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="Postal Code"
                        className="min-h-[42px] w-full rounded-md border border-[#DCD0C3] bg-transparent px-3.5 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:placeholder:text-[#7D7066] dark:focus:border-[#C59B76]"
                      />
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="space-y-3">
                    <span className="block text-xs font-medium">
                      Payment Method
                    </span>
                    <div className="grid grid-cols-3 gap-2 rounded-md border border-[#E4DAD0] bg-[#F1EAE0] p-1 dark:border-[#26201D] dark:bg-[#171412]">
                      {[
                        { id: 'card', label: 'Card' },
                        { id: 'transfer', label: 'Transfer' },
                        { id: 'pod', label: 'Pay on Delivery' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setPaymentMethod(opt.id as PaymentMethod)
                          }
                          className={`min-h-[36px] rounded px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            paymentMethod === opt.id
                              ? 'bg-[#FAF7F2] text-[#1F1916] shadow-xs dark:bg-[#26201D] dark:text-[#F5EFE8]'
                              : 'text-[#6B5D52] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:text-[#F5EFE8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="space-y-3 rounded-md border border-[#E4DAD0] p-4 dark:border-[#26201D]">
                        <div className="flex items-center justify-between text-xs text-[#6B5D52] dark:text-[#A99B8E]">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                            <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Visa · Mastercard · Verve</span>
                          </span>
                          <span>Encrypted</span>
                        </div>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Name on Card"
                          className="min-h-[40px] w-full rounded border border-[#DCD0C3] bg-transparent px-3 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:focus:border-[#C59B76]"
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) =>
                            setCardNumber(formatCardNumber(e.target.value))
                          }
                          placeholder="Card Number (0000 0000 0000 0000)"
                          className="min-h-[40px] w-full rounded border border-[#DCD0C3] bg-transparent px-3 text-xs tabular-nums placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:focus:border-[#C59B76]"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardExpiry}
                            onChange={(e) =>
                              setCardExpiry(formatExpiry(e.target.value))
                            }
                            placeholder="MM/YY"
                            className="min-h-[40px] w-full rounded border border-[#DCD0C3] bg-transparent px-3 text-xs tabular-nums placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:focus:border-[#C59B76]"
                          />
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) =>
                              setCardCvc(e.target.value.replace(/\D/g, ''))
                            }
                            placeholder="CVC"
                            className="min-h-[40px] w-full rounded border border-[#DCD0C3] bg-transparent px-3 text-xs tabular-nums placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:focus:border-[#C59B76]"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'transfer' && (
                      <div className="space-y-3 rounded-md border border-[#E4DAD0] p-4 text-xs dark:border-[#26201D]">
                        <p className="leading-relaxed text-[#5C4F46] dark:text-[#B8AAA0]">
                          Transfer exact order total to{' '}
                          <strong className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                            Strands Lagos Atelier · Providus Bank · 5401928841
                          </strong>{' '}
                          and enter the sender account name below for dispatch
                          confirmation.
                        </p>
                        <input
                          type="text"
                          value={transferSender}
                          onChange={(e) => setTransferSender(e.target.value)}
                          placeholder="Sender Account Name *"
                          className="min-h-[40px] w-full rounded border border-[#DCD0C3] bg-transparent px-3 text-xs placeholder:text-[#8A7B6F] focus:border-[#734B30] focus:outline-none dark:border-[#2C2521] dark:focus:border-[#C59B76]"
                        />
                      </div>
                    )}

                    {paymentMethod === 'pod' && (
                      <div className="flex items-start gap-2.5 rounded-md border border-[#E4DAD0] p-4 text-xs text-[#5C4F46] dark:border-[#26201D] dark:text-[#B8AAA0]">
                        <Truck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                          aria-hidden="true"
                        />
                        <p className="leading-relaxed">
                          Available across Victoria Island, Ikoyi, and Lekki.
                          Our courier carries a verified POS terminal for card
                          or instant transfer upon inspection. Total due on
                          arrival:{' '}
                          <strong className="font-semibold tabular-nums text-[#1F1916] dark:text-[#F5EFE8]">
                            {formatMoney(totalNgn, currency)}
                          </strong>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sticky Checkout Totals & Submit */}
                <div className="border-t border-[#E4DAD0] bg-[#F5EFE7] px-6 py-5 dark:border-[#241F1C] dark:bg-[#151210]">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#6B5D52] dark:text-[#A99B8E]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">
                        {formatMoney(subtotalNgn, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#6B5D52] dark:text-[#A99B8E]">
                      <span>Delivery</span>
                      <span className="tabular-nums">
                        {shippingNgn === 0
                          ? 'Complimentary'
                          : formatMoney(shippingNgn, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#DCD0C3] pt-2 text-sm font-semibold dark:border-[#26201D]">
                      <span>Total</span>
                      <span className="tabular-nums">
                        {formatMoney(totalNgn, currency)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#734B30] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#5E3C25] disabled:opacity-60 dark:bg-[#C59B76] dark:text-[#0E0C0B] dark:hover:bg-[#D4AE8C] cursor-pointer"
                  >
                    {isProcessing ? (
                      <span>Verifying Secure Order...</span>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          Complete Order · {formatMoney(totalNgn, currency)}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Order Confirmation Receipt */}
            {step === 'confirmed' && receipt && (
              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <div className="flex items-start gap-4 rounded-lg border border-[#E4DAD0] bg-[#F5EFE7] p-5 dark:border-[#26201D] dark:bg-[#171412]">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#734B30] dark:text-[#C59B76]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#734B30] dark:text-[#C59B76]">
                      Order {receipt.orderNumber} Confirmed — Preparing Shipment
                    </p>
                    <h3 className="font-display text-2xl font-medium">
                      Thank you, {receipt.customerName}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#6B5D52] dark:text-[#A99B8E]">
                      A copy of your serialized receipt has been queued for{' '}
                      {receipt.email}.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 rounded-lg border border-[#E4DAD0] p-5 text-xs dark:border-[#26201D]">
                  <div className="flex items-center gap-3 border-b border-[#E4DAD0] pb-3 dark:border-[#241F1C]">
                    <img
                      src={BRAND_CREST_IMAGE}
                      alt="Strands Lagos Crest"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded object-cover"
                    />
                    <div>
                      <p className="font-medium">Dispatch Summary</p>
                      <p className="text-[#6B5D52] dark:text-[#A99B8E]">
                        {receipt.createdAt} · {receipt.deliveryLabel}
                      </p>
                    </div>
                  </div>
                  <p className="text-[#5C4F46] dark:text-[#B8AAA0]">
                    <span className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                      Destination:
                    </span>{' '}
                    {receipt.addressSummary}
                  </p>
                  <p className="text-[#5C4F46] dark:text-[#B8AAA0]">
                    <span className="font-medium text-[#1F1916] dark:text-[#F5EFE8]">
                      Payment:
                    </span>{' '}
                    {receipt.paymentLabel}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[#E4DAD0] pt-4 text-xs dark:border-[#241F1C]">
                  {receipt.items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex justify-between gap-4 py-1"
                    >
                      <span className="text-[#5C4F46] dark:text-[#B8AAA0]">
                        {item.quantity}× {item.name} ({item.selectedLength})
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatMoney(
                          item.unitPriceNgn * item.quantity,
                          receipt.currency
                        )}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-[#E4DAD0] pt-3 text-sm font-semibold dark:border-[#241F1C]">
                    <span>Total Paid / Authorized</span>
                    <span className="tabular-nums">
                      {formatMoney(receipt.totalNgn, receipt.currency)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseAndReset}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1F1916] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#734B30] dark:bg-[#F5EFE8] dark:text-[#0E0C0B] dark:hover:bg-[#C59B76] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

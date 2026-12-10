export type CurrencyCode = 'NGN' | 'USD' | 'GBP';

export type ThemeMode = 'dark' | 'light';

export type ProductCategory =
  | 'All'
  | 'Raw Bundles'
  | 'HD Lace Units'
  | 'Closures';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface LengthOption {
  label: string;
  priceDeltaNgn: number;
}

export interface HairProduct {
  id: string;
  indexCode: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  originSpec: string;
  textureNote: string;
  description: string;
  basePriceNgn: number;
  image: string;
  imageObjectPosition?: string;
  badgeText?: string;
  weightSpec: string;
  lifespan: string;
  lengths: LengthOption[];
  capOrWeftOptions: string[];
  craftDetails: string[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: string;
  image: string;
  selectedLength: string;
  selectedVariant: string;
  unitPriceNgn: number;
  quantity: number;
}

export type PaymentMethod = 'card' | 'transfer' | 'pod';

export type DeliveryTier = 'lagos-same-day' | 'dhl-express';

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  addressSummary: string;
  deliveryLabel: string;
  paymentLabel: string;
  items: CartItem[];
  subtotalNgn: number;
  shippingNgn: number;
  totalNgn: number;
  currency: CurrencyCode;
}

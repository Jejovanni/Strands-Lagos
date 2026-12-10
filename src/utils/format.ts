import type { CurrencyCode } from '../types';

const NGN_TO_USD_RATE = 1520;
const NGN_TO_GBP_RATE = 1950;

export function formatMoney(amountNgn: number, currency: CurrencyCode): string {
  if (currency === 'USD') {
    const usd = Math.round(amountNgn / NGN_TO_USD_RATE);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(usd);
  }

  if (currency === 'GBP') {
    const gbp = Math.round(amountNgn / NGN_TO_GBP_RATE);
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits: 0,
    }).format(gbp);
  }

  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amountNgn);
}

export function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

export function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

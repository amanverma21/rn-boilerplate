/**
 * Locale-aware formatting with Intl (Hermes ships it). Pass the app language for consistency.
 */
export const formatCurrency = (amount: number, currency = 'INR', locale = 'en-IN') =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);

export const formatNumber = (value: number, locale = 'en-IN') =>
  new Intl.NumberFormat(locale).format(value);

export const formatCompactNumber = (value: number, locale = 'en') =>
  new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value);

export const formatDate = (
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' },
  locale = 'en-IN'
) => new Intl.DateTimeFormat(locale, options).format(new Date(date));

export const formatTime = (date: Date | string | number, locale = 'en-IN') =>
  new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(date));

/** "just now", "5 min ago", "3 days ago" */
export const formatRelativeTime = (
  date: Date | string | number,
  now = Date.now(),
  locale = 'en'
) => {
  const seconds = Math.round((new Date(date).getTime() - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['week', 604_800],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
  ];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return rtf.format(0, 'second');
};

export const truncate = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

/** Mask all but the last `visible` characters: maskString('9876543210', 4) → '••••••3210'. */
export const maskString = (value: string, visible = 4) =>
  value.length <= visible ? value : '•'.repeat(value.length - visible) + value.slice(-visible);

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

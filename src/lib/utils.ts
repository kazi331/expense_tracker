export const currency = (value: number, currency: string = "USD") => {
  return new Intl.NumberFormat("US", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  }).format(value);
};

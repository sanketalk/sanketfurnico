export function buildWhatsAppHref(whatsappNumber: string | undefined, message: string): string {
  const cleaned = (whatsappNumber || "").replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  if (cleaned.length >= 10) {
    const withCountry = cleaned.length === 10 ? `91${cleaned}` : cleaned;
    return `https://wa.me/${withCountry}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildProductWhatsAppMessage(params: {
  name: string;
  sku: string;
  url: string;
}): string {
  return `Hello Furnico Midnapore, I would like to enquire about:\n\nProduct: ${params.name}\nSKU: ${params.sku}\nLink: ${params.url}`;
}

export function formatINR(price: number | null, priceOnRequest: boolean): string {
  if (priceOnRequest || price === null || price === undefined) {
    return "Price on Request";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

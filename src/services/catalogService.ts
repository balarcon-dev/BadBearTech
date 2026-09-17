import data from "../data/store.json";
export type StockStatus = "disponible" | "ultimas" | "agotado" | "consultar";
export interface ProductImage {
  src: string;
  kind?: string;
  alt: string;
}
export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  price: number | null;
  oldPrice?: number | null;
  images: ProductImage[];
  badge?: string | null;
  stockStatus: StockStatus;
  featured: boolean;
  specs: string[][];
  whatsappText?: string;
}
export const business = data.business;
export const WHATSAPP_NUMBER = business.whatsappNumber;
const products = data.products as Product[];
export const catalogService = {
  list: () => [...products].sort((a, b) => Number(b.featured) - Number(a.featured)),
  bySlug: (slug: string) => products.find((p) => p.slug === slug),
  promotions: () => data.promotions.filter((p) => p.enabled),
};
export const formatPrice = (price: number | null) =>
  price === null
    ? "Consultar precio"
    : new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
      }).format(price);
export const stockLabels: Record<StockStatus, string> = {
  disponible: "Disponible",
  ultimas: "Últimas unidades",
  agotado: "Agotado",
  consultar: "Consultar disponibilidad",
};
export function buildWhatsAppUrl(number: string, origin: string, product?: Product, text?: string) {
  if (!/^[1-9]\d{7,14}$/.test(number)) return null;
  const message =
    text ||
    (product
      ? product.whatsappText ||
        `Hola BadBear 👋\n\nEstoy interesado en:\n${product.name}\n${product.price === null ? "Precio a consultar" : `Precio mostrado: ${formatPrice(product.price)}`}\n\n${product.stockStatus === "agotado" ? "¿Cuándo vuelve a ingresar?" : "¿Tenés disponible?"}\n\nProducto:\n${origin.replace(/\/$/, "")}/producto/${product.slug}`
      : "Hola BadBear 👋 Quiero consultar por sus productos.");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function whatsappUrl(product?: Product, text?: string) {
  return buildWhatsAppUrl(WHATSAPP_NUMBER, window.location.origin, product, text);
}

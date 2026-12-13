/**
 * Honey product configuration for Koofiya Dry Fruits.
 * Demo prices/weights are for website preview — confirm on WhatsApp before fulfilment.
 */

export type ProductVariant = {
  id: string;
  label: string;
  weightLabel: string;
  /** Price in INR. null = show placeholder */
  priceInr: number | null;
  available: boolean;
};

export type HoneyProduct = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription: string;
  images: { src: string; alt: string }[];
  available: boolean;
  availabilityLabel: string;
  currency: "INR";
  market: "India";
  /** Demo catalogue — replace when final pricing is confirmed */
  isDemoPricing: boolean;
  variants: ProductVariant[];
  whatsappNumber: string;
  deliveryNote: string;
  confirmationNote: string;
};

export const honeyProducts: HoneyProduct[] = [
  {
    id: "honey-001",
    name: "Pure Honey",
    slug: "honey",
    tagline: "Nature's Golden Goodness.",
    description:
      "Pure, carefully packed raw honey from Koofiya Dry Fruits. Choose your pack size and order directly on WhatsApp.",
    longDescription:
      "Our pure honey is presented for everyday use — select a pack size, set your quantity, and share delivery details. Orders are reviewed and confirmed by the Koofiya team on WhatsApp before packing and dispatch.",
    images: [
      {
        src: "/images/honey-card-v4.jpg",
        alt: "Pure golden honey jar with wooden dipper",
      },
      {
        src: "/images/honey-jar-clean-bg.jpg",
        alt: "Koofiya branded honey jar on cream background",
      },
    ],
    available: true,
    availabilityLabel: "In stock · India delivery via WhatsApp confirmation",
    currency: "INR",
    market: "India",
    isDemoPricing: true,
    variants: [
      {
        id: "honey-250g",
        label: "Pure Honey",
        weightLabel: "250 g",
        priceInr: 249,
        available: true,
      },
      {
        id: "honey-500g",
        label: "Pure Honey",
        weightLabel: "500 g",
        priceInr: 449,
        available: true,
      },
      {
        id: "honey-1kg",
        label: "Pure Honey",
        weightLabel: "1 kg",
        priceInr: 799,
        available: true,
      },
    ],
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919497273333",
    deliveryNote:
      "Delivery across India is arranged after WhatsApp confirmation. Charges (if any) are shared by the team before dispatch.",
    confirmationNote:
      "Opening WhatsApp does not confirm an order. Your order is confirmed only after the Koofiya team responds.",
  },
  {
    id: "mixed-fruit-honey-002",
    name: "Mixed Fruit Honey",
    slug: "mixed-fruit-honey",
    tagline: "Wholesome Dry Fruits in Golden Honey.",
    description:
      "Rich raw honey generously infused with selected dry fruits and nuts — crafted for natural taste and everyday nutrition.",
    longDescription:
      "Our Mixed Fruit Honey blends carefully chosen almonds, cashews, pistachios, walnuts, raisins and dried fruits in pure golden honey. Select your pack size and quantity, then confirm your order directly on WhatsApp.",
    images: [
      {
        src: "/images/businesses/dry-fruits-clean.jpg",
        alt: "Mixed Fruit Honey jar packed with dry fruits and golden raw honey",
      },
      {
        src: "/images/mixed-fruit-honey-jar.jpg",
        alt: "Koofiya Mixed Fruit Honey studio glass jar on cream background",
      },
    ],
    available: true,
    availabilityLabel: "In stock · India delivery via WhatsApp confirmation",
    currency: "INR",
    market: "India",
    isDemoPricing: true,
    variants: [
      {
        id: "mixed-honey-250g",
        label: "Mixed Fruit Honey",
        weightLabel: "250 g",
        priceInr: 349,
        available: true,
      },
      {
        id: "mixed-honey-500g",
        label: "Mixed Fruit Honey",
        weightLabel: "500 g",
        priceInr: 649,
        available: true,
      },
      {
        id: "mixed-honey-1kg",
        label: "Mixed Fruit Honey",
        weightLabel: "1 kg",
        priceInr: 1199,
        available: true,
      },
    ],
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919497273333",
    deliveryNote:
      "Delivery across India is arranged after WhatsApp confirmation. Charges (if any) are shared by the team before dispatch.",
    confirmationNote:
      "Opening WhatsApp does not confirm an order. Your order is confirmed only after the Koofiya team responds.",
  },
];

export const honeyProduct: HoneyProduct = honeyProducts[0];

export function formatInr(amount: number | null): string {
  if (amount === null) return "Price on request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function lineTotalInr(
  unitPrice: number | null,
  quantity: number,
): number | null {
  if (unitPrice === null) return null;
  return unitPrice * quantity;
}

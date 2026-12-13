import type { Metadata } from "next";
import { HoneyShop } from "@/components/dry-fruits/HoneyShop";
import { honeyProduct } from "@/lib/data/product";

export const metadata: Metadata = {
  title: "Pure Honey & Mixed Fruit Honey — Koofiya Dry Fruits",
  description:
    "Order Pure Honey and Mixed Fruit Honey from Koofiya Dry Fruits directly via WhatsApp.",
  openGraph: {
    title: "Pure Honey & Mixed Fruit Honey | Koofiya Dry Fruits",
    description:
      "Order Pure Honey and Mixed Fruit Honey from Koofiya Dry Fruits directly via WhatsApp.",
    images: [
      { url: honeyProduct.images[0].src, alt: honeyProduct.images[0].alt },
    ],
  },
};

export default function DryFruitsPage() {
  return <HoneyShop />;
}

"use client";

import Image from "next/image";
import { useState } from "react";
import {
  formatInr,
  honeyProducts,
  lineTotalInr,
  type HoneyProduct,
  type ProductVariant,
} from "@/lib/data/product";
import { OrderModal } from "@/components/dry-fruits/OrderModal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type SelectedOrder = {
  product: HoneyProduct;
  variant: ProductVariant;
  quantity: number;
};

function ProductCard({
  product,
  onOrder,
}: {
  product: HoneyProduct;
  onOrder: (order: SelectedOrder) => void;
}) {
  const [variantId, setVariantId] = useState(
    product.variants[1]?.id ?? product.variants[0].id,
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const total = lineTotalInr(variant.priceInr, quantity);

  return (
    <article className="flex h-full flex-col overflow-hidden border border-border bg-white">
      <div className="relative aspect-[4/3] bg-honey-bg">
        <Image
          src={product.images[activeImage].src}
          alt={product.images[activeImage].alt}
          fill
          quality={80}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {product.images.length > 1 ? (
          <div className="absolute right-3 bottom-3 flex gap-1.5">
            {product.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveImage(idx)}
                aria-label={`View ${product.name} image ${idx + 1}`}
                className={`relative h-10 w-10 overflow-hidden border bg-white transition-all ${
                  activeImage === idx
                    ? "border-foreground ring-1 ring-foreground"
                    : "border-white/80 opacity-85 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-accent">
              Koofiya Dry Fruits
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {product.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-foreground">
              {formatInr(total)}
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.12em] text-muted">
              {variant.weightLabel} × {quantity}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {product.variants.map((v) => {
            const selected = v.id === variant.id;
            return (
              <button
                key={v.id}
                type="button"
                disabled={!v.available}
                onClick={() => setVariantId(v.id)}
                className={`rounded-md border px-2.5 py-2 text-left transition-colors disabled:opacity-40 ${
                  selected
                    ? "border-foreground bg-foreground text-white"
                    : "border-border bg-white hover:border-foreground/35"
                }`}
              >
                <span className="block text-xs font-medium sm:text-sm">
                  {v.weightLabel}
                </span>
                <span
                  className={`mt-0.5 block text-[0.7rem] ${
                    selected ? "text-white/75" : "text-muted"
                  }`}
                >
                  {formatInr(v.priceInr)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
          <div className="inline-flex items-center border border-border bg-white">
            <button
              type="button"
              className="px-3 py-1.5 text-base leading-none text-muted hover:text-foreground"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={`Decrease ${product.name} quantity`}
            >
              −
            </button>
            <span className="w-9 border-x border-border py-1.5 text-center text-sm font-medium text-foreground">
              {quantity}
            </span>
            <button
              type="button"
              className="px-3 py-1.5 text-base leading-none text-muted hover:text-foreground"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              aria-label={`Increase ${product.name} quantity`}
            >
              +
            </button>
          </div>

          <Button
            type="button"
            variant="whatsapp"
            className="flex-1"
            disabled={!product.available || !variant.available}
            onClick={() => onOrder({ product, variant, quantity })}
          >
            Order on WhatsApp
          </Button>
        </div>
      </div>
    </article>
  );
}

export function DryFruitsProducts() {
  const [order, setOrder] = useState<SelectedOrder | null>(null);

  return (
    <section
      id="products"
      className="scroll-mt-24 border-t border-border bg-honey-bg py-16 lg:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Products"
            title="Pure Honey & Mixed Fruit Honey"
            description="Choose from our two signature natural products, select your pack size, and confirm your order directly on WhatsApp."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {honeyProducts.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.06}>
              <ProductCard product={product} onOrder={setOrder} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-muted">
          Demo prices are shown for website preview. Opening WhatsApp does not
          confirm an order — final amount and delivery details are confirmed by
          Koofiya Dry Fruits after they reply.
        </p>
      </Container>

      {order ? (
        <OrderModal
          open
          onClose={() => setOrder(null)}
          product={order.product}
          variant={order.variant}
          quantity={order.quantity}
        />
      ) : null}
    </section>
  );
}

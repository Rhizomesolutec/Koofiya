"use client";

import Image from "next/image";
import { DryFruitsProducts } from "@/components/dry-fruits/DryFruitsProducts";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function HoneyShop() {
  return (
    <>
      <section className="relative overflow-hidden bg-honey-bg">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(181,138,82,0.12),_transparent_50%)]" />
        <Container className="relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <Reveal variant="heading">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-honey-accent">
              Koofiya Dry Fruits · Shop
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Nature&apos;s Golden Goodness.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Explore our two signature offerings — Pure Honey and Mixed Fruit
              Honey. Select your pack size and place your order directly on
              WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="primary"
                onClick={() =>
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Shop Products
              </Button>
              <Button href="/businesses/dry-fruits" variant="secondary">
                About Dry Fruits
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative aspect-[4/5] overflow-hidden border border-border bg-white">
                <Image
                  src="/images/honey-card-v4.jpg"
                  alt="Pure golden honey jar with wooden dipper"
                  fill
                  priority
                  quality={80}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] overflow-hidden border border-border bg-white">
                <Image
                  src="/images/businesses/dry-fruits-clean.jpg"
                  alt="Mixed Fruit Honey jar packed with dry fruits and golden honey"
                  fill
                  priority
                  quality={80}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <DryFruitsProducts />

      <section className="border-t border-border bg-background-soft py-14 lg:py-16">
        <Container className="grid gap-8 sm:grid-cols-3">
          {[
            {
              title: "Select & order",
              text: "Choose Pure Honey or Mixed Fruit Honey, pick your pack size and share delivery details.",
            },
            {
              title: "Confirm on WhatsApp",
              text: "We confirm availability, amount and delivery before packing.",
            },
            {
              title: "India delivery",
              text: "Dispatch details are shared after the team confirms your order.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-border pt-5">
              <h3 className="text-base font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}

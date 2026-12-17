import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SocialBadge } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Koofiya Group to explore our businesses, services and opportunities.",
};

async function ContactFormSection({
  searchParams,
}: {
  searchParams: Promise<{ business?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = params.business;
  const defaultBusiness = Array.isArray(raw) ? (raw[0] ?? "") : (raw ?? "");

  return <EnquiryForm defaultBusiness={defaultBusiness} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const email = siteConfig.contact.email;
  const phone = siteConfig.contact.phone;
  const address = siteConfig.contact.address;
  const socialEntries = (
    Object.entries(siteConfig.social) as [
      keyof typeof siteConfig.social,
      string,
    ][]
  ).filter(([, url]) => Boolean(url));

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Contact
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s start a conversation.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Share your enquiry and the Koofiya Group team will follow up.
            Opening WhatsApp or email does not confirm a response until the team
            replies.
          </p>

          <dl className="mt-8 space-y-5 border-t border-border pt-7 sm:mt-10 sm:pt-8">
            {email ? (
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-accent">
                  Email
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  <a href={`mailto:${email}`} className="hover:underline">
                    {email}
                  </a>
                </dd>
              </div>
            ) : null}
            {phone ? (
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-accent">
                  Phone
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:underline"
                  >
                    {phone}
                  </a>
                </dd>
              </div>
            ) : null}
            {address ? (
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-accent">
                  Address
                </dt>
                <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-foreground">
                  {address}
                </dd>
              </div>
            ) : null}
            {socialEntries.length > 0 ? (
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-accent">
                  Connect
                </dt>
                <dd className="mt-2.5 flex flex-wrap gap-2.5">
                  {socialEntries.map(([key, url]) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-medium text-foreground transition-all hover:border-foreground/30 hover:bg-background-soft"
                    >
                      <SocialBadge network={key} size="sm" />
                      <span>{siteConfig.socialLabels[key]}</span>
                    </a>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="border border-border bg-background-soft p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Enquiry form
            </h2>
            <p className="mt-2 text-sm text-muted">
              Fields marked as required help us respond accurately.
            </p>
            <div className="mt-6">
              <Suspense fallback={<p className="text-sm text-muted">Loading form…</p>}>
                <ContactFormSection searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

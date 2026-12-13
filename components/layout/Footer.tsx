import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { businesses } from "@/lib/data/businesses";
import { siteConfig } from "@/lib/data/site";
import { Container } from "@/components/ui/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

function displayContact(
  value: string,
  placeholder: string,
): { text: string; href?: string } {
  if (!value) return { text: placeholder };
  if (value.includes("@")) return { text: value, href: `mailto:${value}` };
  if (/^\+?[\d\s-]+$/.test(value)) {
    return { text: value, href: `tel:${value.replace(/\s/g, "")}` };
  }
  return { text: value };
}

function SocialIcon({
  network,
}: {
  network: keyof typeof siteConfig.social;
}) {
  switch (network) {
    case "instagram":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "whatsappChannel":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer() {
  const email = siteConfig.contact.email
    ? displayContact(siteConfig.contact.email, "")
    : null;
  const phone = siteConfig.contact.phone
    ? displayContact(siteConfig.contact.phone, "")
    : null;
  const address = siteConfig.contact.address
    ? displayContact(siteConfig.contact.address, "")
    : null;

  const socialEntries = (
    Object.entries(siteConfig.social) as [
      keyof typeof siteConfig.social,
      string,
    ][]
  ).filter(([, url]) => Boolean(url));

  return (
    <footer className="border-t border-border bg-background-soft">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.tagline} A diversified group building focused
              businesses across travel, food, CCTV, recruitment and home
              services.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/dry-fruits"
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    Shop Honey
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                Businesses
              </h3>
              <ul className="mt-4 space-y-2.5">
                {businesses.map((biz) => (
                  <li key={biz.slug}>
                    <Link
                      href={`/businesses/${biz.slug}`}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {biz.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {email ? (
                  <li>
                    {email.href ? (
                      <a
                        href={email.href}
                        className="transition-colors hover:text-foreground"
                      >
                        {email.text}
                      </a>
                    ) : (
                      <span>{email.text}</span>
                    )}
                  </li>
                ) : null}
                {phone ? (
                  <li>
                    {phone.href ? (
                      <a
                        href={phone.href}
                        className="transition-colors hover:text-foreground"
                      >
                        {phone.text}
                      </a>
                    ) : (
                      <span>{phone.text}</span>
                    )}
                  </li>
                ) : null}
                {address ? (
                  <li className="whitespace-pre-line leading-relaxed">
                    {address.text}
                  </li>
                ) : null}
              </ul>

              {socialEntries.length > 0 ? (
                <ul className="mt-5 flex flex-wrap items-center gap-2.5">
                  {socialEntries.map(([key, url]) => (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={siteConfig.socialLabels[key]}
                        title={siteConfig.socialLabels[key]}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <SocialIcon network={key} />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © <CopyrightYear /> Koofiya Group. All rights reserved.
          </p>
          <div className="flex gap-5 text-sm text-muted">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Use
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

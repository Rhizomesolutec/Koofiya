import type { siteConfig } from "@/lib/data/site";

export type SocialNetwork = keyof typeof siteConfig.social;

const brandStyles: Record<
  SocialNetwork,
  { background: string; shadow: string }
> = {
  instagram: {
    background:
      "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
    shadow: "0 4px 14px rgba(220, 39, 67, 0.28)",
  },
  facebook: {
    background: "#1877F2",
    shadow: "0 4px 14px rgba(24, 119, 242, 0.28)",
  },
  whatsappChannel: {
    background: "#25D366",
    shadow: "0 4px 14px rgba(37, 211, 102, 0.3)",
  },
  linkedin: {
    background: "#0A66C2",
    shadow: "0 4px 14px rgba(10, 102, 194, 0.28)",
  },
  twitter: {
    background: "#111111",
    shadow: "0 4px 14px rgba(17, 17, 17, 0.22)",
  },
};

export function SocialGlyph({
  network,
  size = 18,
}: {
  network: SocialNetwork;
  size?: number;
}) {
  switch (network) {
    case "instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "whatsappChannel":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialBadge({
  network,
  size = "md",
}: {
  network: SocialNetwork;
  size?: "sm" | "md";
}) {
  const style = brandStyles[network];
  const dims = size === "sm" ? "h-6 w-6" : "h-10 w-10";
  const glyphSize = size === "sm" ? 13 : 19;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-white ${dims}`}
      style={{
        background: style.background,
        boxShadow: size === "md" ? style.shadow : undefined,
      }}
    >
      <SocialGlyph network={network} size={glyphSize} />
    </span>
  );
}

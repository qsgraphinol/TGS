export const siteConfig = {
  name: "Taheri General Supplies",
  shortName: "TGS",
  url: "https://www.tgs-group.example",
  description:
    "Taheri General Supplies (TGS) unites three specialist divisions — the Better Sisal Initiative's hand-woven sisal décor, Culinary Guild's premium food supply, and Elite Fenestration's architectural systems — under one accountable, sustainability-led group.",
  ogImage: "/opengraph-image",
  links: {
    elite: "https://elitefenestration.com",
  },
  contact: {
    exportsEmail: "exports@tgs.example",
    generalEmail: "hello@tgs.example",
    phone: "+000 0000 0000",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Better Sisal", href: "/bsi" },
  { label: "Products", href: "/products" },
  { label: "Culinary Guild", href: "/culinary" },
  { label: "Elite Fenestration", href: "/elite" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  divisions: [
    { label: "Better Sisal Initiative", href: "/bsi" },
    { label: "Culinary Guild", href: "/culinary" },
    { label: "Elite Fenestration", href: "/elite" },
    { label: "All products", href: "/products" },
  ],
  company: [
    { label: "About TGS", href: "/about" },
    { label: "Sustainability", href: "/#sustainability" },
    { label: "Standards & Commitments", href: "/bsi#standards" },
  ],
  connect: [
    { label: "Contact & Export Desk", href: "/contact" },
    { label: "Request a quote", href: "/contact" },
    { label: "Download catalogue", href: "/contact" },
  ],
};

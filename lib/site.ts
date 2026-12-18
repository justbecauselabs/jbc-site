export const siteUrl = "https://www.justbecauselabs.com";
export const siteName = "Just Because Labs";
export const siteDescription =
  "Just Because Labs LLC is a small US software company that makes consumer apps, including Tote, REMi and Greens.";
export const siteTitle = "Just Because Labs | Makers of Tote, REMi and Greens";
export const companyName = "Just Because Labs LLC";
export const contactEmail = "chris@justbecauselabs.com";
// The company has no privacy policy or terms of its own yet, so the site links Tote's.
export const privacyPolicyUrl = "https://tote.fyi/privacy";
export const termsUrl = "https://tote.fyi/terms";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  image: string;
  category: string;
  platforms: string;
};

export const products: Product[] = [
  {
    slug: "tote",
    name: "Tote",
    tagline: "Save anything. Find it later.",
    description:
      "Save screenshots, links, TikToks, recipes, restaurants, outfits, books and trip ideas in one place, then organize, map and search them later.",
    url: "https://tote.fyi",
    image: "https://tote.fyi/images/tote-og-default.jpg",
    category: "LifestyleApplication",
    platforms: "iPhone, iPad, Mac, Android and the web",
  },
  {
    slug: "remi",
    name: "REMi",
    tagline: "A dream journal that guards your morning.",
    description:
      "Each morning REMi locks the apps you scroll until you tell it last night's dream, then reads the dream against your star chart.",
    url: "https://dreamwithremi.com",
    image: "https://dreamwithremi.com/og.png",
    category: "LifestyleApplication",
    platforms: "iPhone",
  },
  {
    slug: "greens",
    name: "Greens",
    tagline: "The golf app for your whole group.",
    description:
      "Golf GPS yardages, live Stroke Play, Match Play, Skins and Nines for your group, and a handicap that updates itself.",
    url: "https://greensgolf.app",
    image: "https://greensgolf.app/opengraph-image",
    category: "SportsApplication",
    platforms: "iPhone and Apple Watch",
  },
];

// Pages that set openGraph lose the inherited app/opengraph-image, so they name it directly.
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: siteName };

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName, locale: "en_US", url: path, title, description, images: [shareImage] },
    twitter: { card: "summary_large_image" as const, title, description, images: [shareImage] },
  };
}

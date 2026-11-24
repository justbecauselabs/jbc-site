import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, products, siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Apps built by Just Because Labs: Tote, a save-anything app; REMi, a dream journal; and Greens, a golf GPS and scorecard app.",
  path: "/portfolio",
});

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Just Because Labs portfolio",
  url: `${siteUrl}/portfolio`,
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "MobileApplication",
      name: product.name,
      description: product.description,
      url: product.url,
      image: product.image,
      applicationCategory: product.category,
      operatingSystem: "iOS",
      publisher: { "@type": "Organization", name: "Just Because Labs LLC", url: siteUrl },
    },
  })),
};

export default function Portfolio() {
  return (
    <div className="min-h-screen py-20">
      <JsonLd data={portfolioJsonLd} />
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Our Work
        </h1>
        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          Apps we&apos;ve designed, built and shipped. Each one started as something we wanted for ourselves.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <a
              key={product.slug}
              id={product.slug}
              href={product.url}
              target="_blank"
              rel="noopener"
              className="group flex flex-col overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-900/20 to-transparent transition-all hover:border-purple-500/50 hover:-translate-y-1"
            >
              <div className="relative aspect-[1200/630] w-full overflow-hidden bg-black/40">
                <Image
                  src={product.image}
                  alt={`${product.name}: ${product.tagline}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-semibold">{product.name}</h2>
                <p className="mt-1 text-purple-300">{product.tagline}</p>
                <p className="mt-4 flex-1 text-gray-400">{product.description}</p>
                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="text-gray-500">{product.platforms}</span>
                  <span className="text-pink-400 group-hover:text-pink-300">
                    {new URL(product.url).host} ↗
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { contactEmail, pageMetadata, products, siteDescription, siteTitle } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Just Because Labs", description: siteDescription, path: "/" }),
  title: { absolute: siteTitle },
};

const tote = products.find((product) => product.slug === "tote")!;

export default function Home() {
  return (
    <div>
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent animate-gradient">
              We make consumer apps
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Just Because Labs LLC is a small software company in the United States. Our main app is Tote. You save
              screenshots, links, TikToks, recipes and places to it, and find them again later.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={tote.url} target="_blank" rel="noopener" className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105">
                Get Tote
              </a>
              <a href="/portfolio" className="px-8 py-3 border border-purple-500 rounded-full hover:bg-purple-500/20 transition-all">
                Our apps
              </a>
              <a href="/story" className="px-8 py-3 border border-purple-500 rounded-full hover:bg-purple-500/20 transition-all">
                About us
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">What we do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-900/30 to-transparent p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-3">Apps for phones, computers and the web</h3>
              <p className="text-gray-400">We make apps for iPhone, iPad, Mac, Apple Watch and Android, and web apps that run in any browser.</p>
            </div>
            <div className="bg-gradient-to-br from-pink-900/30 to-transparent p-8 rounded-xl border border-pink-500/20 hover:border-pink-500/40 transition-all">
              <div className="text-4xl mb-4">🛠️</div>
              <h3 className="text-xl font-semibold mb-3">Made in-house</h3>
              <p className="text-gray-400">We design, build and maintain each of our apps ourselves.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-transparent p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-xl font-semibold mb-3">Support by email</h3>
              <p className="text-gray-400">
                Questions about Tote, REMi or Greens go to{" "}
                <a href={`mailto:${contactEmail}`} className="text-purple-400 hover:text-purple-300 transition-colors">
                  {contactEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our main app</h2>
          <a
            href={tote.url}
            target="_blank"
            rel="noopener"
            className="group grid overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-900/30 to-transparent transition-all hover:border-purple-500/50 md:grid-cols-2"
          >
            <div className="relative aspect-[1200/630] w-full overflow-hidden bg-black/40 md:aspect-auto md:min-h-[300px]">
              <Image
                src={tote.image}
                alt={`${tote.name}: ${tote.tagline}`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-10">
              <h3 className="text-3xl font-semibold">{tote.name}</h3>
              <p className="mt-2 text-xl text-purple-300">{tote.tagline}</p>
              <p className="mt-4 text-gray-400">{tote.description}</p>
              <p className="mt-4 text-sm text-gray-500">Runs on {tote.platforms}.</p>
              <span className="mt-6 text-pink-400 group-hover:text-pink-300">
                Get {tote.name} at {new URL(tote.url).host} ↗
              </span>
            </div>
          </a>
          <p className="mt-8 text-center">
            <a href="/portfolio" className="text-purple-400 hover:text-purple-300 transition-colors">
              See all our apps →
            </a>
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-purple-900/10 via-transparent to-pink-900/10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Get in touch</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Questions about Tote, our other apps or the company? Email us at{" "}
            <a href={`mailto:${contactEmail}`} className="text-purple-400 hover:text-purple-300 transition-colors">
              {contactEmail}
            </a>
            .
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105">
            Contact us
          </a>
        </div>
      </section>
    </div>
  );
}

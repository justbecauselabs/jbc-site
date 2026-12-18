import type { Metadata } from "next";
import { contactEmail, pageMetadata, products } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Just Because Labs LLC is a small US software company. We make Tote, a save-anything app, plus REMi and Greens.",
  path: "/story",
});

const productIcons: Record<string, string> = { tote: "🧺", remi: "🌙", greens: "⛳" };

export default function Story() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            About us
          </h1>

          <div className="prose prose-lg prose-invert mx-auto">
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 p-8 rounded-2xl mb-8 border border-purple-500/20">
              <h2 className="text-3xl font-semibold mb-6 text-purple-300">Who we are</h2>

              <p className="text-gray-300 mb-6">
                Just Because Labs LLC is a small software company in the United States. It is an Ohio limited
                liability company. We make consumer apps for iPhone, iPad, Mac, Apple Watch, Android and the web.
              </p>

              <p className="text-gray-300 mb-6">
                We design, build and maintain our apps ourselves. Each one started as something we wanted to use.
              </p>

              <div className="my-8 p-6 bg-black/50 rounded-xl border-l-4 border-purple-500">
                <p className="text-purple-300 font-semibold">Tote: Save anything. Find it later.</p>
                <p className="text-sm text-gray-400 mt-2">Our main app, at tote.fyi</p>
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-pink-300">What we make</h3>

              <p className="text-gray-300 mb-6">
                Tote is an app for saving things you want to find later. You can save screenshots, links, TikToks,
                recipes, places and more. You can sort what you save into lists, see saved places on a map and search all of it.
                It runs on iPhone, iPad, Mac, Android and the web.
              </p>

              <p className="text-gray-300 mb-6">
                We also make REMi, a dream journal for iPhone, and Greens, a golf app for iPhone and Apple Watch.
              </p>

              <div className="grid md:grid-cols-3 gap-6 my-8">
                {products.map((product) => (
                  <a
                    key={product.slug}
                    href={product.url}
                    target="_blank"
                    rel="noopener"
                    className="text-center p-4 no-underline"
                  >
                    <div className="text-4xl mb-2">{productIcons[product.slug]}</div>
                    <h4 className="font-semibold text-purple-300">{product.name}</h4>
                    <p className="text-sm text-gray-400">{product.tagline}</p>
                    <p className="text-xs text-gray-500 mt-2">{product.platforms}</p>
                  </a>
                ))}
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-pink-300">Contact</h3>

              <p className="text-gray-300 mb-6">
                Email{" "}
                <a href={`mailto:${contactEmail}`} className="text-purple-400 hover:text-purple-300">
                  {contactEmail}
                </a>{" "}
                with questions about the company or any of our apps.
              </p>

              <div className="mt-8 p-6 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl text-center">
                <p className="text-xl font-semibold text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text">
                  See all our apps on the{" "}
                  <a href="/portfolio" className="text-purple-300">
                    portfolio page
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

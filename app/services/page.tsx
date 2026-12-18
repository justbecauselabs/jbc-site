import type { Metadata } from "next";
import { contactEmail, pageMetadata, privacyPolicyUrl, products, termsUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "What we do",
  description:
    "Just Because Labs designs, builds and maintains its own consumer apps for iPhone, iPad, Mac, Apple Watch, Android and the web.",
  path: "/services",
});

const tote = products.find((product) => product.slug === "tote")!;

export default function Services() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          What we do
        </h1>

        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          We make our own consumer apps. We design them, write the code and keep them running after launch.
        </p>

        <div className="grid gap-8 mb-16">
          <div className="bg-gradient-to-r from-purple-900/20 to-transparent p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
            <div className="flex items-start gap-4">
              <div className="text-4xl">📱</div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-3">Apps for phones, computers and the web</h3>
                <p className="text-gray-300 mb-4">
                  We build apps for Apple devices and Android, and web apps that run in any browser.
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2">
                  <li>iPhone and iPad</li>
                  <li>Mac</li>
                  <li>Apple Watch</li>
                  <li>Android</li>
                  <li>The web</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-900/20 to-transparent p-8 rounded-2xl border border-pink-500/20 hover:border-pink-500/40 transition-all">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🧺</div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-3">Tote, our main app</h3>
                <p className="text-gray-300 mb-4">
                  {tote.tagline} Tote runs on {tote.platforms}. Get it at{" "}
                  <a href={tote.url} target="_blank" rel="noopener" className="text-purple-400 hover:text-purple-300 transition-colors">
                    {new URL(tote.url).host}
                  </a>
                  .
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2">
                  <li>Save screenshots, links, TikToks, recipes, places and more</li>
                  <li>Organize what you save into lists</li>
                  <li>Saved places show up on a map</li>
                  <li>Search everything you have saved</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/20 to-transparent p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
            <div className="flex items-start gap-4">
              <div className="text-4xl">✉️</div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-3">Support</h3>
                <p className="text-gray-300 mb-4">
                  We answer questions about all of our apps by email.
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2">
                  <li>
                    Email{" "}
                    <a href={`mailto:${contactEmail}`} className="text-purple-400 hover:text-purple-300 transition-colors">
                      {contactEmail}
                    </a>
                  </li>
                  <li>
                    <a href={privacyPolicyUrl} className="text-purple-400 hover:text-purple-300 transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href={termsUrl} className="text-purple-400 hover:text-purple-300 transition-colors">
                      Terms
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black/50 p-8 rounded-2xl border border-white/10 text-center">
          <h2 className="text-3xl font-semibold mb-4">Questions?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Write to us about Tote, our other apps, partnerships or press.
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105">
            Contact us
          </a>
        </div>
      </div>
    </div>
  );
}

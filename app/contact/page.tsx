"use client";

import { useState } from "react";
import { companyName, contactEmail, privacyPolicyUrl, termsUrl } from "@/lib/site";

const topics = ["Tote", "REMi", "Greens", "Business or partnerships", "Press", "Something else"];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    topic: topics[0],
  });

  // The site has no backend, so the form opens the visitor's email app with the message filled in.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${formData.topic}: message from ${formData.name}`;
    const body = `${formData.message}\n\n${formData.name}\n${formData.email}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Contact us
        </h1>

        <div className="max-w-4xl mx-auto">
          <p className="text-xl text-center text-gray-300 mb-12">
            Questions about Tote, REMi, Greens or the company? Email us at{" "}
            <a href={`mailto:${contactEmail}`} className="text-purple-400 hover:text-purple-300 transition-colors">
              {contactEmail}
            </a>
            , or use the form below.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Your name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="Jane Smith"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="jane@example.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="topic" className="block text-sm font-medium mb-2">Topic</label>
                  <select
                    id="topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({...formData, topic: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  >
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>{topic}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors h-32 resize-none"
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-[1.02]"
                >
                  Write email
                </button>
                <p className="text-sm text-gray-400">This opens your email app with your message filled in.</p>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6">Contact details</h2>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-900/20 to-transparent p-6 rounded-xl border border-purple-500/20">
                    <h3 className="font-semibold mb-2">Email</h3>
                    <a href={`mailto:${contactEmail}`} className="text-gray-300 hover:text-purple-400 transition-colors">
                      {contactEmail}
                    </a>
                  </div>

                  <div className="bg-gradient-to-r from-pink-900/20 to-transparent p-6 rounded-xl border border-pink-500/20">
                    <h3 className="font-semibold mb-2">App support</h3>
                    <p className="text-gray-300">For help with Tote, REMi or Greens, email us and say which app you use.</p>
                  </div>

                  <div className="bg-gradient-to-r from-purple-900/20 to-transparent p-6 rounded-xl border border-purple-500/20">
                    <h3 className="font-semibold mb-2">Company</h3>
                    <p className="text-gray-300">{companyName}</p>
                    <p className="text-sm text-gray-400 mt-1">An Ohio limited liability company</p>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 p-6 rounded-xl border border-white/10">
                <h3 className="font-semibold mb-3">Privacy and legal</h3>
                <p className="text-gray-300 text-sm mb-3">
                  For privacy questions or to ask us to delete your data, email {contactEmail}.
                </p>
                <p className="text-sm">
                  <a href={privacyPolicyUrl} className="text-purple-400 hover:text-purple-300 transition-colors">
                    Privacy Policy
                  </a>
                  <span className="text-gray-500"> · </span>
                  <a href={termsUrl} className="text-purple-400 hover:text-purple-300 transition-colors">
                    Terms
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

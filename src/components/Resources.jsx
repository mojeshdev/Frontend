import React, { useState } from "react";

const faqs = [
  {
    q: "How long should I prepare for IELTS?",
    a: "A dedicated 6–8 week plan with daily practice is ideal for most students.",
  },
  {
    q: "Is computer-based IELTS easier than paper-based?",
    a: "It depends on your typing speed and comfort. The question patterns are identical.",
  },
  {
    q: "Can I retake a single module?",
    a: "Yes. IELTS now allows one-module retakes in certain test centers.",
  },
];

export default function Resources() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <main className="mt-20">
      {/* Top Banner */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-16 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Student Resources
        </h1>
        <p className="max-w-2xl mx-auto text-indigo-100 text-lg">
          Everything you need to prepare for your IELTS journey—curated by our
          expert trainers.
        </p>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto p-8 space-y-16">
        {/* Study Tips */}
        <div>
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">
            📚 Study Tips
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Practice each module daily (Reading, Writing, Listening, Speaking).",
              "Use official IELTS materials and time yourself for real-test conditions.",
              "Record your speaking and analyze fluency and pronunciation.",
            ].map((tip, i) => (
              <div
                key={i}
                className="bg-white shadow hover:shadow-lg rounded-xl p-6 border border-gray-100 text-gray-700 transition"
              >
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Band Score Guide */}
        <div>
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">
            🎯 Band Score Guide
          </h2>
          <p className="text-gray-700 leading-relaxed max-w-3xl">
            To achieve <strong>Band 7+</strong>, focus on grammar accuracy,
            vocabulary range, and task response. Practice under timed conditions
            and use our{" "}
            <span className="text-indigo-600 font-semibold">
              AI scoring tool
            </span>{" "}
            to track progress. Remember: Consistency is key.
          </p>
        </div>

        {/* Recommended Materials */}
        <div>
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">
            📖 Recommended Materials
          </h2>
          <ul className="list-disc ml-6 text-gray-700 space-y-2">
            <li>Cambridge IELTS Series (Books 10–18)</li>
            <li>British Council Official Practice Tests</li>
            <li>IELTS Liz & Makkar Speaking PDFs</li>
            <li>Apps like Magoosh or E2Language for on-the-go practice</li>
          </ul>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">
            ❓ Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex justify-between items-center px-4 py-3 bg-gray-50 hover:bg-gray-100 transition text-left font-medium text-gray-800"
                >
                  {f.q}
                  <span>{openIndex === i ? "–" : "+"}</span>
                </button>
                {openIndex === i && (
                  <div className="px-4 py-3 text-gray-700 bg-white">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-50 py-12 text-center">
        <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
          Ready to put these tips into action?
        </h3>
        <p className="text-gray-600 mb-6">
          Join our next IELTS batch and get access to live coaching and AI
          tools.
        </p>
        <a
          href="#contact"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold shadow transition"
        >
          Enroll Now
        </a>
      </section>
    </main>
  );
}

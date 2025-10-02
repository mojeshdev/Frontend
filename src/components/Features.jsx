import React from "react";

const features = [
  {
    title: "Speaking Practice",
    desc: "Daily speaking sessions with feedback from experts.",
    icon: "💬",
  },
  {
    title: "Mock Tests",
    desc: "Real exam-like mock tests to track your progress.",
    icon: "📝",
  },
  {
    title: "Guaranteed Band",
    desc: "Target your desired band score with proven strategies.",
    icon: "🎯",
  },
  {
    title: "Flexible Schedule",
    desc: "Attend classes online or offline at your convenience.",
    icon: "📅",
  },
];

const Features = () => (
  <section
    id="features"
    className="py-20 px-6 md:px-16 bg-gradient-to-b from-gray-50 to-white"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
      Our Key Features
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
      {features.map((f, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition transform hover:-translate-y-1 text-center"
        >
          <div className="text-4xl mb-4">{f.icon}</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {f.title}
          </h3>
          <p className="text-gray-600">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;

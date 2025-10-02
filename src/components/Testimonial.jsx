import { Star, Menu } from "lucide-react";
import React from "react";

const testimonials = [
  {
    name: "Anjali",
    text: "IELTSPro helped me achieve a band 8 with their expert guidance!",
  },
  {
    name: "Ravi",
    text: "The mock tests and speaking practice were incredibly helpful.",
  },
  {
    name: "Sophia",
    text: "Flexible schedules made it easy to prepare while working full-time.",
  },
];

const Testimonials = () => (
  <section
    id="testimonials"
    className="py-20 px-6 md:px-16 bg-blue-50 relative overflow-hidden"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
      What Our Students Say
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 text-center"
        >
          <div className="flex justify-center mb-3">
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className="text-yellow-400 fill-yellow-400 w-5 h-5"
              />
            ))}
          </div>
          <p className="text-gray-600 mb-4 italic">"{t.text}"</p>
          <h4 className="font-semibold text-gray-800">- {t.name}</h4>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;

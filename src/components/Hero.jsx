import React from "react";
import { Link } from "react-router-dom";

const Hero = () => (
  <section className="pt-32 pb-16 bg-gradient-to-r from-blue-500 to-indigo-500 text-center md:text-left md:flex md:items-center md:justify-between px-6 md:px-16 text-white">
    <div className="max-w-xl">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        Achieve Your Desired IELTS Band Score
      </h1>
      <p className="text-blue-100 mb-6 text-lg">
        Join our professional coaching program with expert trainers and modern
        resources to excel in your IELTS exam.
      </p>
      {/* ✅ Link styled as button */}
      <Link
        to="/resources"
        className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow"
      >
        Get Started
      </Link>
    </div>

    <img
      src="IELTS.webp"
      alt="IELTS Coaching"
      className="mt-10 md:mt-0 md:ml-10 rounded-xl shadow-2xl w-full md:w-1/2 border-4 border-white/20"
    />
  </section>
);

export default Hero;

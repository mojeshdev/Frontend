import React from "react";

const Footer = () => (
  <footer
    id="contact"
    className="bg-gray-900 text-gray-300 py-12 px-6 md:px-16"
  >
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto text-center md:text-left">
      <div>
        <h3 className="text-xl font-bold text-white mb-3">IELTSPro</h3>
        <p>Your trusted partner for IELTS success.</p>
      </div>
      <div>
        <h4 className="font-semibold text-white mb-3">Quick Links</h4>
        <ul className="space-y-2">
          <li>
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
          </li>
          <li>
            <a href="#testimonials" className="hover:text-white transition">
              Testimonials
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-white mb-3">Contact</h4>
        <p>Email: info@ieltspro.com</p>
        <p>Phone: +91 98765 43210</p>
      </div>
    </div>
    <div className="text-center mt-10 text-gray-500">
      &copy; 2025 IELTSPro. All rights reserved.
    </div>
  </footer>
);

export default Footer;

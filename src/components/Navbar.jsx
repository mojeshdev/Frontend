import { useState } from "react";
import React from "react";
import { Star, Menu } from "lucide-react";

const Navbar = () => {
const [open, setOpen] = React.useState(false);
return (
    <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
    <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-blue-600">IELTSPro</div>
        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
        <li>
            <a href="#features" className="hover:text-blue-600 transition">
            Features
            </a>
        </li>
        <li>
            <a href="#testimonials" className="hover:text-blue-600 transition">
            Testimonials
            </a>
        </li>
        <li>
            <a href="#contact" className="hover:text-blue-600 transition">
            Contact
            </a>
        </li>
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
        <Menu className="w-6 h-6 text-gray-700" />
        </button>
    </div>
    {open && (
        <ul className="md:hidden bg-white shadow-md space-y-4 p-4 text-center font-medium text-gray-700">
        <li>
            <a href="#features" className="block hover:text-blue-600">
            Features
            </a>
        </li>
        <li>
            <a href="#testimonials" className="block hover:text-blue-600">
            Testimonials
            </a>
        </li>
        <li>
            <a href="#contact" className="block hover:text-blue-600">
            Contact
            </a>
        </li>
        </ul>
    )}
    </nav>
);
};

export default Navbar;

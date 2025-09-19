"use client";

import React from "react";
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-green-200 text-gray-900">
      {/* Header */}
      <header className="w-full py-6 bg-white shadow-md mt-4">
        <nav className="flex justify-between items-center max-w-5xl mx-auto px-6">
          <h1 className="text-2xl font-bold text-indigo-600">My Website</h1>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="hover:text-indigo-500 font-medium">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-indigo-500 font-medium">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* About Content */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-indigo-600">About Us</h2>
        <p className="mt-6 text-gray-700 text-lg leading-relaxed">
          Welcome to the About Page! <br />
          This page is built with <span className="font-semibold">Next.js 15</span> 
          and styled using <span className="font-semibold">Tailwind CSS</span>.
        </p>

        <div className="mt-10 flex justify-center">
          <img
            src="ary.jpg"
            alt="About"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

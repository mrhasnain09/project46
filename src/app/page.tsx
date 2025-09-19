"use client";

import React from "react";
import Link from "next/link";

const HomePage = () => {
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

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center max-w-5xl mx-auto px-6 py-16">
        {/* Text */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-4xl font-extrabold text-gray-800">
            Welcome to My Website
          </h2>
          <p className="text-gray-600 text-lg">
            This is a simple homepage created with Next.js 15 and Tailwind CSS.
          </p>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700 transition">
            Start Now
          </button>
        </div>

        {/* Image */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img
            src="ary.jpg"
            alt="Sample"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
};

export default HomePage;

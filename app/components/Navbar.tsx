"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#373643] shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center space-x-3 transition-transform hover:scale-105">
            <Image
              src="/vnoteslogo.png"
              alt="VNotes Logo"
              width={40}
              height={40}
              className="h-10 w-10"
              priority
            />
            <span className="text-xl font-bold text-white">
              V<span className="text-[#7678ed]">Notes</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-8 md:flex">
            <Link
              href="/"
              className="text-gray-300 transition-colors hover:text-[#7678ed]"
            >
              Home
            </Link>
            <Link
              href="/notes"
              className="text-gray-300 transition-colors hover:text-[#7678ed]"
            >
              Notes
            </Link>
            <Link
              href="/about"
              className="text-gray-300 transition-colors hover:text-[#7678ed]"
            >
              About
            </Link>
            <button className="rounded-lg bg-[#7678ed] px-6 py-2 font-semibold text-white transition-all hover:bg-[#5f61d8] hover:shadow-lg">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:bg-[#4a4857] hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#7678ed] md:hidden"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            {!isMenuOpen ? (
              <svg
                className="block h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            ) : (
              <svg
                className="block h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden ${
          isMenuOpen ? "block" : "hidden"
        } border-t border-[#4a4857]`}
      >
        <div className="space-y-1 px-2 pb-3 pt-2">
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 transition-colors hover:bg-[#4a4857] hover:text-[#7678ed]"
          >
            Home
          </Link>
          <Link
            href="/notes"
            className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 transition-colors hover:bg-[#4a4857] hover:text-[#7678ed]"
          >
            Notes
          </Link>
          <Link
            href="/about"
            className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 transition-colors hover:bg-[#4a4857] hover:text-[#7678ed]"
          >
            About
          </Link>
          <button className="mt-2 w-full rounded-lg bg-[#7678ed] px-6 py-2 font-semibold text-white transition-all hover:bg-[#5f61d8] hover:shadow-lg">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}

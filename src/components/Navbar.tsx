"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-black/90 backdrop-blur-md text-white shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-4">
        {/* 🔹 Logo Section */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"      // 👈 Place your logo here (public/logo.png)
            alt="Infinix Logo"
            width={45}
            height={45}
            className="rounded-md"
          />
          <span className="text-2xl font-bold text-infinixGreen tracking-wide">
            Infinix<span className="text-white">.</span>
          </span>
        </Link>

        {/* 🔹 Navigation Links */}
        <div className="space-x-6 text-sm md:text-base">
          <Link href="/" className="hover:text-infinixGreen transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-infinixGreen transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-infinixGreen transition">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

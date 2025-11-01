"use client";
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-gray-300 text-center py-6 mt-16">
      <p>© {new Date().getFullYear()} Infinix Mobile. All Rights Reserved.</p>
      <p className="text-sm text-gray-500 mt-2">Designed with Next.js 15 & Tailwind CSS</p>
    </footer>
  );
};

export default Footer;

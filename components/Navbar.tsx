"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Home, Search, FileText, User } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"buyer" | "seller">("buyer");

  const navLinks = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "Search Properties", href: "/search", icon: <Search size={18} /> },
    { name: "Seller Section", href: "/#seller", icon: <User size={18} /> },
    { name: "Terms", href: "/#terms", icon: <FileText size={18} /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            MLSPortal
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition"
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            {/* Buyer / Seller Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setMode("buyer")}
                className={`px-3 py-1 rounded-md text-sm ${
                  mode === "buyer"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                Buyer
              </button>

              <button
                onClick={() => setMode("seller")}
                className={`px-3 py-1 rounded-md text-sm ${
                  mode === "seller"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                Seller
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-gray-700 py-2"
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            <div className="flex bg-gray-100 rounded-lg p-1 w-fit">
              <button
                onClick={() => setMode("buyer")}
                className={`px-3 py-1 rounded-md text-sm ${
                  mode === "buyer"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                Buyer
              </button>

              <button
                onClick={() => setMode("seller")}
                className={`px-3 py-1 rounded-md text-sm ${
                  mode === "seller"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                Seller
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

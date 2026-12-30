"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-white border-b border-gray-200 shadow-sm">
      <nav
        className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo - SVG already includes "SkillKwiz" and "How much do you know?" on white background */}
        <Link
          href="/"
          className="flex items-center shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="SkillKwiz Home"
        >
          <div className="h-14 w-[190px] sm:w-[220px] overflow-hidden flex items-center justify-center bg-white">
            <img
              src="/images/SVG%20File-%20logo.svg"
              alt="SkillKwiz - How much do you know?"
              className="w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] max-w-none -translate-y-[7px] sm:-translate-y-[8px] select-none"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group py-2 px-1 text-sm lg:text-base transition-colors ${
                  isActive
                    ? "text-[#00418d] font-semibold"
                    : "text-gray-700 hover:text-[#00418d] font-medium"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#00418d] to-[#f6c648] transition-transform duration-300 origin-left motion-reduce:transition-none ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-[#00418d] hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-200 shadow-lg py-3 px-4 flex flex-col gap-1 z-50"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`py-3 px-4 rounded-md text-base transition-colors ${
                  isActive
                    ? "bg-[#c3dfff]/40 text-[#00418d] font-semibold"
                    : "text-gray-800 hover:bg-gray-100 hover:text-[#00418d] font-medium"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

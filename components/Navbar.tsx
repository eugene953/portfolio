"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme";

import { Globe } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const navLinks = [
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const rafId = requestAnimationFrame(() => setMounted(true));
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!mounted) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-background/80 backdrop-blur-md py-3 border-border"
          : "bg-transparent py-5 border-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter">
          <span className="text-gradient">EM</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t?.nav?.[link.key] || link.key}
            </Link>
          ))}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setLanguage(language === "en" ? "fr" : "en")}
            className="p-2 rounded-full hover:bg-secondary transition-colors font-semibold text-xs flex items-center gap-1"
            aria-label="Toggle Language"
          >
            <Globe size={16} />
            {language.toUpperCase()}
          </button>
          <a
            href="/CV-NFOUA-EUGENE-MGBA.pdf"
            download="CV-NFOUA-EUGENE-MGBA.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full btn-gradient text-sm font-semibold"
          >
            <Download size={16} />
            {t?.nav?.cv || "CV"}
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setLanguage(language === "en" ? "fr" : "en")}
            className="p-2 rounded-full hover:bg-secondary transition-colors font-semibold text-xs flex items-center gap-1"
          >
            <Globe size={16} />
            {language.toUpperCase()}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium hover:text-primary"
                >
                  {t?.nav?.[link.key] || link.key}
                </Link>
              ))}
              <a
                href="/CV-NFOUA-EUGENE-MGBA.pdf"
                download="CV-NFOUA-EUGENE-MGBA.pdf"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl btn-gradient text-sm font-semibold"
                onClick={() => setIsOpen(false)}
              >
                <Download size={16} />
                {t?.nav?.downloadCv || "Download CV"}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

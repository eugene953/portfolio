"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/config/portfolio-data";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  const hero = t?.hero || portfolioData.hero;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-violet-500/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
            {hero.availability || "Available for new opportunities"}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            {hero.greeting} <span className="text-gradient">{hero.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-muted mb-8">
            {hero.title}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted mb-10 leading-relaxed">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#projects"
              className="group flex items-center gap-2 px-8 py-4 rounded-full btn-gradient text-lg font-bold shadow-lg shadow-violet-500/20"
            >
              {hero.cta}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 rounded-full border border-border hover:bg-secondary text-lg font-bold transition-all"
            >
              {hero.secondaryCta}
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-muted">
            <Link href={siteConfig.links.github} className="hover:text-primary transition-colors">
              <Github size={24} />
            </Link>
            <Link href={siteConfig.links.linkedin} className="hover:text-primary transition-colors">
              <Linkedin size={24} />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}

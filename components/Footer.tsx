"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  const footer = t?.footer || {
    description: "Building the future of the web, one pixel at a time. Designed and developed with passion.",
    copyright: "© {0} Nfoua Eugene Mgba. All rights reserved."
  };
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <Link href="/" className="text-2xl font-bold tracking-tighter mb-4 inline-block">
              <span className="text-gradient">EM</span>
            </Link>
            <p className="text-muted text-sm max-w-xs">
              {footer.description}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex items-center gap-6">
              <Link href={siteConfig.links.github} className="p-2 rounded-full border border-border hover:bg-primary hover:text-white transition-all">
                <Github size={20} />
              </Link>
              <Link href={siteConfig.links.linkedin} className="p-2 rounded-full border border-border hover:bg-primary hover:text-white transition-all">
                <Linkedin size={20} />
              </Link>
              <Link href={`mailto:${siteConfig.contact.email}`} className="p-2 rounded-full border border-border hover:bg-primary hover:text-white transition-all">
                <Mail size={20} />
              </Link>
            </div>
            <p className="text-muted text-sm italic">
              {footer.copyright?.replace("{0}", currentYear.toString())}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { portfolioData } from "@/config/portfolio-data";
import { useLanguage } from "@/components/LanguageProvider";

export default function About() {
  const { t } = useLanguage();
  const about = t?.about || portfolioData.about;

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-square max-w-md mx-auto lg:mx-0">
               <Image 
                src="/Eugene.png"
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-2xl -z-0 blur-2xl opacity-20" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-indigo-500 rounded-full -z-0 blur-2xl opacity-20" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{about.title}</h2>
            <div className="space-y-6 text-lg text-muted leading-relaxed">
              <p>{about.description1}</p>
              <p>{about.description2}</p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-4xl font-bold text-primary mb-1">2+</h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted">{about.yearsExpLabel || "Years Experience"}</p>
              </div>
              <div>
                <h3 className="text-4xl font-bold text-primary mb-1">5+</h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted">{about.projectsCompletedLabel || "Projects Completed"}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

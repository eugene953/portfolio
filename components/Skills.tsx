"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/config/portfolio-data";
import { useLanguage } from "@/components/LanguageProvider";

export default function Skills() {
  const { t } = useLanguage();
  const skillsData = t?.skills || portfolioData.skills;
  const categories = t?.skills?.categories || portfolioData.skills;

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{skillsData.title || "Technical Expertise"}</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            {skillsData.description || "A comprehensive overview of the technologies and tools I specialize in to build exceptional digital products."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((skillGroup: any, idx: number) => {
            const Icon = portfolioData.skills[idx]?.icon;
            return (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-secondary/50 border border-border hover:border-primary/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {Icon && <Icon size={24} />}
                </div>
                <h3 className="text-xl font-bold mb-6">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item: string) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs font-medium bg-background border border-border rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

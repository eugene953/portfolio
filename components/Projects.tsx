"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { portfolioData } from "@/config/portfolio-data";
import { useLanguage } from "@/components/LanguageProvider";

export default function Projects() {
  const { t } = useLanguage();
  const projectsData = t?.projects || {
    title: "Featured Projects",
    description: "A collection of my recent work, showcasing my skills in building scalable and user-centric applications.",
    items: portfolioData.projects,
    sourceCode: "Source Code",
    liveDemo: "Live Demo"
  };

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{projectsData.title}</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            {projectsData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectsData.items.map((project: any, idx: number) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-background rounded-3xl overflow-hidden border border-border shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-4">
                    <Link
                      href={project.demo}
                      className="p-2 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-all"
                    >
                      <ExternalLink size={20} />
                    </Link>
                    <Link
                      href={project.github}
                      className="p-2 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-all"
                    >
                      <Github size={20} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag: any) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold tracking-wider uppercase px-2 py-1 bg-primary/5 text-primary border border-primary/10 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex items-center gap-4">
                  <Link href={project.demo} className="text-sm font-bold flex items-center gap-1 hover:underline">
                    {projectsData.liveDemo} <ExternalLink size={14} />
                  </Link>
                  <Link href={project.github} className="text-sm font-bold flex items-center gap-1 hover:underline">
                    {projectsData.sourceCode} <Github size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

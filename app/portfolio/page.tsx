"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const projects = [
  {
    src: "/photo-1.jpg",
    title: "Residential Boiler Installation",
    category: "Heating",
    description: "Full boiler replacement for a multi-family home in Albany.",
  },
  {
    src: "/photo-2.jpg",
    title: "Commercial Plumbing Retrofit",
    category: "Plumbing",
    description:
      "Complete plumbing overhaul for a downtown Albany commercial property.",
  },
];

export default function PortfolioPage() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-warm-900 mt-3 mb-6">
              Portfolio
            </h1>
            <p className="text-stone-500 text-lg max-w-2xl leading-relaxed">
              A selection of projects that showcase our commitment to quality
              craftsmanship and attention to detail.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-stone-200 hover:border-maroon-500/20 transition-all duration-500"
                  onClick={() => setSelected(i)}
                >
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-900/90 via-warm-900/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-maroon-400 text-xs font-medium tracking-wide uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-white font-semibold text-lg mt-1">
                      {project.title}
                    </h3>
                    <p className="text-stone-300 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-warm-900/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full aspect-[4/3] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={projects[selected].src}
                alt={projects[selected].title}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-warm-900/80 text-white flex items-center justify-center hover:bg-warm-800 transition-colors duration-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-warm-900/90 to-transparent">
                <span className="text-maroon-400 text-xs font-medium tracking-wide uppercase">
                  {projects[selected].category}
                </span>
                <h3 className="text-white font-semibold text-xl mt-1">
                  {projects[selected].title}
                </h3>
                <p className="text-stone-300 text-sm mt-1">
                  {projects[selected].description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

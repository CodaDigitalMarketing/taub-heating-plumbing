"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const posts = [
  {
    title: "5 Signs Your Furnace Needs Replacing",
    excerpt:
      "If your furnace is over 15 years old and your energy bills keep climbing, it might be time for an upgrade. Here's what to look for.",
    date: "March 15, 2026",
    category: "Heating",
    readTime: "4 min read",
    image: "/photo-1.jpg",
  },
  {
    title: "How to Prevent Frozen Pipes This Winter",
    excerpt:
      "Frozen pipes are one of the most common — and costly — winter plumbing issues. These simple steps can save you thousands in repairs.",
    date: "February 28, 2026",
    category: "Plumbing",
    readTime: "3 min read",
    image: "/photo-2.jpg",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
              Insights
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-warm-900 mt-3 mb-6">
              Blog
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              Tips, advice, and industry insights to help you maintain your home
              and make informed decisions about your heating and plumbing
              systems.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <article className="group bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-maroon-500/20 transition-all duration-500 hover:shadow-lg hover:shadow-maroon-500/5 h-full flex flex-col cursor-pointer">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-maroon-500 text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-xs text-stone-400 mb-3">
                      <span>{post.date}</span>
                      <span className="w-1 h-1 rounded-full bg-stone-300" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-warm-900 font-semibold text-lg mb-2 group-hover:text-maroon-500 transition-colors duration-500">
                      {post.title}
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 text-maroon-500 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all duration-500">
                      Read More
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

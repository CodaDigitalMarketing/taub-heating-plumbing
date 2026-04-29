"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import ReviewCarousel, { StarRating } from "@/components/ReviewCarousel";

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
              Testimonials
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-warm-900 mt-3 mb-6">
              What Our Clients Say
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              Don&apos;t just take our word for it. Here&apos;s what homeowners
              and businesses across Albany have to say about working with Taub
              Heating & Plumbing.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Carousel Rows */}
      <section className="pb-12">
        <ReviewCarousel />
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl md:text-4xl font-bold text-maroon-500 mb-2"
                >
                  3.8
                </motion.div>
                <div className="flex justify-center mb-2">
                  <StarRating rating={4} />
                </div>
                <p className="text-stone-600 text-xs tracking-wide uppercase">
                  Average Rating
                </p>
              </div>
              <div>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-3xl md:text-4xl font-bold text-maroon-500 mb-2"
                >
                  34+
                </motion.div>
                <p className="text-stone-600 text-xs tracking-wide uppercase mt-4">
                  Verified Reviews
                </p>
              </div>
              <div>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl md:text-4xl font-bold text-maroon-500 mb-2"
                >
                  95%
                </motion.div>
                <p className="text-stone-600 text-xs tracking-wide uppercase mt-4">
                  Would Recommend
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import ReviewCarousel from "@/components/ReviewCarousel";

const services = [
  {
    title: "Heating Systems",
    description:
      "Expert installation, repair, and maintenance of furnaces, boilers, and radiant heating systems.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
        />
      </svg>
    ),
  },
  {
    title: "Plumbing Services",
    description:
      "Comprehensive plumbing solutions from leak repair to full system installations and repiping.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
  },
  {
    title: "HVAC Solutions",
    description:
      "Complete climate control including air conditioning, ventilation, and air quality systems.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

const stats = [
  { value: "25+", label: "Years Experience" },
  { value: "2,500+", label: "Projects Completed" },
  { value: "24/7", label: "Emergency Service" },
  { value: "100%", label: "Licensed & Insured" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/albany.jpg"
            alt="Albany, NY"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-50/40 via-warm-50/60 to-warm-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-warm-50/80 via-transparent to-warm-50/40" />
        </div>

        {/* Accent glow */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-maroon-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <ScrollReveal>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-900 leading-tight mb-6">
                Quality Heating &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-maroon-500 to-maroon-700">
                  Plumbing
                </span>{" "}
                You Can Trust
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg text-stone-700 max-w-xl mb-10 leading-relaxed">
                Professional HVAC, heating, and plumbing services for
                residential and commercial properties. Built on reliability,
                precision, and honest work.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact">
                  Request a Free Quote
                  <svg
                    className="w-4 h-4 ml-2"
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
                </Button>
                <Button href="/services" variant="secondary">
                  Explore Services
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 -mt-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-white/80 backdrop-blur-xl rounded-2xl border border-stone-200 shadow-lg shadow-stone-200/50">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-maroon-500 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-stone-600 tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src="/photo-2.jpg"
                    alt="Our team at work"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-maroon-500/10 to-transparent rounded-2xl -z-10" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mt-3 mb-6">
                Albany&apos;s Trusted Name in Heating & Plumbing
              </h2>
              <p className="text-stone-700 leading-relaxed mb-6">
                Taub Heating & Plumbing has been the go-to choice for homeowners
                and businesses throughout the Capital Region. We combine
                old-school craftsmanship with modern technology to deliver
                solutions that last.
              </p>
              <p className="text-stone-700 leading-relaxed mb-8">
                From emergency repairs to full system installations, our licensed
                technicians bring expertise and care to every job — big or small.
              </p>
              <Button href="/services" variant="secondary">
                Our Services
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-warm-100/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
                What We Do
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mt-3">
                Our Core Services
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="group p-8 bg-white border border-stone-200 rounded-2xl hover:border-maroon-500/20 transition-all duration-500 hover:shadow-lg hover:shadow-maroon-500/5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-maroon-500/10 text-maroon-500 flex items-center justify-center mb-6 group-hover:bg-maroon-500/20 transition-colors duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-warm-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Button href="/services">View All Services</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mt-3">
                What Our Clients Say
              </h2>
            </div>
          </ScrollReveal>
        </div>
        <ReviewCarousel />
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-warm-100/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-stone-700 text-lg max-w-2xl mx-auto mb-10">
              Whether you need a quick repair or a complete installation, our
              team is ready to help. Contact us today for a free, no-obligation
              estimate.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button href="/contact">Get Your Free Quote</Button>
              <Button href="tel:5184638885" variant="secondary">
                Call (518) 463-8885
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

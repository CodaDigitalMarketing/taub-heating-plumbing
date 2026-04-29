"use client";

import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

const services = [
  {
    title: "Furnace Installation & Repair",
    description:
      "High-efficiency furnace systems installed and serviced by certified technicians. We handle gas, electric, and oil-fired systems with precision and care.",
    features: [
      "Energy-efficient upgrades",
      "Same-day emergency repair",
      "Annual maintenance plans",
    ],
  },
  {
    title: "Boiler Systems",
    description:
      "Complete boiler services from installation to maintenance. We work with steam, hot water, and combination boiler systems for residential and commercial properties.",
    features: [
      "Steam & hot water boilers",
      "Pressure testing & inspection",
      "System conversions",
    ],
  },
  {
    title: "Plumbing Repair & Installation",
    description:
      "Full-service plumbing from leak detection to complete repiping. Our licensed plumbers handle everything from dripping faucets to major water line work.",
    features: [
      "Leak detection & repair",
      "Pipe replacement & repiping",
      "Fixture installation",
    ],
  },
  {
    title: "Water Heater Services",
    description:
      "Tank and tankless water heater installation, repair, and replacement. We help you choose the right system for your home's hot water demands.",
    features: [
      "Tank & tankless options",
      "Energy-efficient models",
      "Fast replacement service",
    ],
  },
  {
    title: "Air Conditioning",
    description:
      "Stay cool with professional AC installation, repair, and seasonal tune-ups. We service all major brands and system types.",
    features: [
      "Central AC systems",
      "Ductless mini-splits",
      "Seasonal tune-ups",
    ],
  },
  {
    title: "Drain Cleaning",
    description:
      "Professional drain clearing using advanced equipment. From routine maintenance to stubborn blockages, we restore full flow quickly and effectively.",
    features: [
      "Video camera inspection",
      "Hydro jetting",
      "Preventive maintenance",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
              Our Expertise
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-warm-900 mt-3 mb-6">
              Services We Provide
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              From routine maintenance to complex installations, Taub Heating &
              Plumbing delivers professional solutions for every heating,
              cooling, and plumbing need.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group p-8 bg-white border border-stone-200 rounded-2xl hover:border-maroon-500/20 transition-all duration-500 hover:shadow-lg hover:shadow-maroon-500/5 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-2 h-2 rounded-full bg-maroon-500 mt-2.5 shrink-0" />
                    <h3 className="text-xl font-semibold text-warm-900">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6 pl-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2 pl-6">
                    {service.features.map((feature, j) => (
                      <li
                        key={j}
                        className="flex items-center gap-2 text-sm text-stone-600"
                      >
                        <svg
                          className="w-4 h-4 text-maroon-500 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-warm-100/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-warm-900 mb-4">
              Need a Service Not Listed?
            </h2>
            <p className="text-stone-600 mb-8 max-w-xl mx-auto">
              We handle a wide range of heating, plumbing, and HVAC work. Get
              in touch and tell us what you need — we&apos;ll take it from
              there.
            </p>
            <Button href="/contact">Contact Us Today</Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

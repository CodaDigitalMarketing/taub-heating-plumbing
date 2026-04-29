"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-warm-900 text-sm placeholder:text-stone-400 focus:outline-none focus:border-maroon-500/50 focus:ring-1 focus:ring-maroon-500/20 transition-all duration-300";
  const errorClasses = "text-red-500 text-xs mt-1.5";

  return (
    <>
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-maroon-500 text-sm font-medium tracking-wide uppercase">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-warm-900 mt-3 mb-6">
              Contact Us
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              Have a question or need a quote? Fill out the form below and
              we&apos;ll get back to you as soon as possible.
            </p>
          </ScrollReveal>

          <div className="grid lg:grid-cols-5 gap-16 mt-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                {submitted ? (
                  <div className="p-8 bg-white border border-maroon-500/20 rounded-2xl text-center shadow-sm">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-maroon-500/10 flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-maroon-500"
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
                    </div>
                    <h3 className="text-xl font-semibold text-warm-900 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-stone-600 text-sm">
                      Thank you for reaching out. We&apos;ll respond within one
                      business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-stone-600 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          className={`${inputClasses} ${errors.name ? "border-red-400/50" : ""}`}
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                        />
                        {errors.name && (
                          <p className={errorClasses}>{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm text-stone-600 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          className={`${inputClasses} ${errors.email ? "border-red-400/50" : ""}`}
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                        />
                        {errors.email && (
                          <p className={errorClasses}>{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-stone-600 mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          className={inputClasses}
                          placeholder="(518) 555-0123"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-stone-600 mb-2">
                          Service Needed
                        </label>
                        <select
                          className={inputClasses}
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value,
                            })
                          }
                        >
                          <option value="">Select a service</option>
                          <option value="heating">Heating</option>
                          <option value="plumbing">Plumbing</option>
                          <option value="hvac">HVAC / Air Conditioning</option>
                          <option value="water-heater">Water Heater</option>
                          <option value="drain">Drain Cleaning</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-stone-600 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={5}
                        className={`${inputClasses} resize-none ${errors.message ? "border-red-400/50" : ""}`}
                        placeholder="Tell us about your project or issue..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                      />
                      {errors.message && (
                        <p className={errorClasses}>{errors.message}</p>
                      )}
                    </div>

                    <Button type="submit" className="w-full sm:w-auto">
                      Send Message
                    </Button>
                  </form>
                )}
              </ScrollReveal>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.2}>
                <div className="space-y-6">
                  <div className="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm">
                    <h3 className="text-warm-900 font-semibold mb-4">
                      Business Location
                    </h3>
                    <div className="space-y-4 text-sm text-stone-600">
                      <div className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 text-maroon-500 mt-0.5 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <div>
                          <p className="text-warm-900 font-medium">Address</p>
                          <p>388 Elk St</p>
                          <p>Albany, NY 12206</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 text-maroon-500 mt-0.5 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        <div>
                          <p className="text-warm-900 font-medium">Phone</p>
                          <a
                            href="tel:5184638885"
                            className="hover:text-maroon-500 transition-colors duration-500"
                          >
                            (518) 463-8885
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm">
                    <h3 className="text-warm-900 font-semibold mb-4">
                      Service Hours
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-stone-600">Monday – Friday</span>
                        <span className="text-stone-700">8:00 AM – 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-600">Saturday</span>
                        <span className="text-stone-700">9:00 AM – 2:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-600">Sunday</span>
                        <span className="text-stone-700">Closed</span>
                      </div>
                      <div className="pt-3 mt-3 border-t border-stone-200">
                        <p className="text-maroon-500 text-xs font-medium">
                          24/7 Emergency Service Available
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

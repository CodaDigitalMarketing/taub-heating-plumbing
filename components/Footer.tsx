import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-warm-900 border-t border-warm-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-maroon-500 to-maroon-700 flex items-center justify-center text-white font-bold text-lg">
                T
              </div>
              <div>
                <span className="text-white font-semibold tracking-wide">
                  TAUB
                </span>
                <span className="text-stone-400 text-sm ml-2">
                  Heating & Plumbing
                </span>
              </div>
            </div>
            <p className="text-stone-400 text-sm max-w-sm leading-relaxed">
              Professional heating, plumbing, and HVAC services serving Albany,
              NY and surrounding areas. Quality craftsmanship you can trust.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium text-sm mb-4 tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Services", "Blog", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-stone-400 text-sm hover:text-maroon-400 transition-colors duration-500"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium text-sm mb-4 tracking-wide uppercase">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 text-maroon-400 shrink-0"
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
                388 Elk St, Albany, NY 12206
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-maroon-400 shrink-0"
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
                <a
                  href="tel:5184638885"
                  className="hover:text-maroon-400 transition-colors duration-500"
                >
                  (518) 463-8885
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-warm-800 text-center text-stone-500 text-xs">
          &copy; {new Date().getFullYear()} Taub Heating & Plumbing. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useRef, useEffect } from "react";

const reviews = [
  {
    name: "Michael R.",
    rating: 5,
    text: "Taub came out same day when our furnace died in the middle of January. Professional, fast, and fair pricing. Can't recommend them enough.",
    service: "Furnace Repair",
  },
  {
    name: "Sarah L.",
    rating: 5,
    text: "We've been using Taub for all our plumbing needs for years. They're always on time, clean up after themselves, and do excellent work.",
    service: "Plumbing",
  },
  {
    name: "David K.",
    rating: 4,
    text: "Great experience with our boiler installation. The team was knowledgeable and walked us through everything. Very pleased with the result.",
    service: "Boiler Installation",
  },
  {
    name: "Jennifer M.",
    rating: 5,
    text: "Called at 10pm with a burst pipe and they were at our house within the hour. Saved us from major water damage. Truly grateful.",
    service: "Emergency Plumbing",
  },
  {
    name: "Robert T.",
    rating: 5,
    text: "Honest and reliable. They gave us a fair quote, showed up on time, and the new water heater works perfectly. Old-fashioned service at its best.",
    service: "Water Heater",
  },
  {
    name: "Amanda W.",
    rating: 4,
    text: "Had a tricky drain issue that two other companies couldn't fix. Taub diagnosed it quickly and had it resolved the same day. Very impressed.",
    service: "Drain Cleaning",
  },
  {
    name: "James H.",
    rating: 5,
    text: "Replaced our entire HVAC system. The crew was professional from start to finish. Our energy bills have dropped significantly since the upgrade.",
    service: "HVAC Installation",
  },
  {
    name: "Patricia C.",
    rating: 5,
    text: "We've recommended Taub to all our neighbors. Consistent quality, fair prices, and they treat your home like it's their own.",
    service: "General Service",
  },
];

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-maroon-400" : "text-stone-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="flex-shrink-0 w-80 p-6 bg-white border border-stone-200 rounded-2xl mx-3 shadow-sm">
      <StarRating rating={review.rating} />
      <p className="text-stone-700 text-sm leading-relaxed mt-4 mb-6">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-warm-900 font-medium text-sm">{review.name}</p>
          <p className="text-stone-400 text-xs">{review.service}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-maroon-500/10 flex items-center justify-center text-maroon-500 text-xs font-bold">
          {review.name.charAt(0)}
        </div>
      </div>
    </div>
  );
}

function InfiniteCarousel({ direction }: { direction: "left" | "right" }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId: number;
    let position = 0;
    const speed = direction === "left" ? 0.5 : -0.5;

    const animate = () => {
      position -= speed;
      const totalWidth = container.scrollWidth / 2;
      if (direction === "left" && Math.abs(position) >= totalWidth) {
        position = 0;
      } else if (direction === "right" && position > 0) {
        position = -totalWidth;
      }
      container.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [direction]);

  const items = direction === "left" ? reviews.slice(0, 4) : reviews.slice(4);
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div ref={containerRef} className="flex will-change-transform">
        {doubled.map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </div>
    </div>
  );
}

export { reviews, InfiniteCarousel };

export default function ReviewCarousel() {
  return (
    <div className="space-y-6">
      <InfiniteCarousel direction="left" />
      <InfiniteCarousel direction="right" />
    </div>
  );
}

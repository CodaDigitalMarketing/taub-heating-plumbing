"use client";

import Link from "next/link";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium rounded-xl transition-all duration-500 cursor-pointer";

  const variants = {
    primary:
      "text-white bg-gradient-to-r from-maroon-500 to-maroon-600 border border-maroon-400/20 shadow-sm shadow-maroon-500/10 hover:shadow-lg hover:shadow-maroon-500/15 hover:border-maroon-400/30",
    secondary:
      "text-stone-700 bg-white border border-stone-200 hover:border-stone-300 hover:text-warm-900 hover:shadow-lg hover:shadow-stone-200/50",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

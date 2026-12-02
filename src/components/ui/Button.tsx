import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "teal" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-rose-deep text-white hover:bg-rose-deeper shadow-[0_6px_18px_-8px_rgb(184_71_85/0.6)]",
  outline:
    "border border-rose-deep/70 text-rose-deep hover:bg-rose-50 hover:border-rose-deep",
  teal: "bg-teal-deep text-white hover:bg-teal-deeper shadow-[0_6px_18px_-8px_rgb(11_111_103/0.55)]",
  ghost: "text-ink hover:text-rose-deep",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.95rem]",
};

type Props = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  /** Links externos abrem em nova aba com rel seguro. */
  external?: boolean;
  "aria-label"?: string;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  ...rest
}: Props) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-wide transition-all duration-300 active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

import type { ReactNode, ButtonHTMLAttributes } from "react";
import Link from "next/link";

type ButtonVariant = "coral" | "plum" | "cream" | "mint" | "caramel";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  coral: "bg-wrapper-coral-dark text-white border-[#9B2A32] hover:bg-[#a12f36]",
  plum: "bg-plum-ink text-white border-plum-ink hover:bg-[#48244A]",
  cream: "bg-white text-plum-ink border-[#DDD4DC] hover:bg-[#FAF8F6]",
  mint: "bg-emerald-50 text-emerald-950 border-emerald-300 hover:bg-emerald-100",
  caramel: "bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100",
};

interface TactileButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const SIZE_STYLES = {
  sm: "px-3.5 py-2 text-sm rounded-xl",
  md: "px-5 py-2.5 text-sm sm:text-base rounded-xl",
  lg: "px-5 py-3 text-base rounded-2xl",
};

export function TactileButton({
  variant = "coral",
  size = "md",
  className = "",
  children,
  ...props
}: TactileButtonProps) {
  return (
    <button
      className={`sim-tactile-sm inline-flex cursor-pointer items-center justify-center gap-2 border-2 font-display font-bold leading-none shadow-xs disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface TactileLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  children: ReactNode;
}

export function TactileLink({
  href,
  variant = "coral",
  size = "md",
  external = false,
  className = "",
  children,
}: TactileLinkProps) {
  const classes = `sim-tactile-sm inline-flex cursor-pointer items-center justify-center gap-2 border-2 font-display font-bold leading-none shadow-xs ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

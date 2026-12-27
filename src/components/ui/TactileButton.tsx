import type { ReactNode, ButtonHTMLAttributes } from "react";
import Link from "next/link";

type ButtonVariant = "coral" | "plum" | "cream" | "mint" | "caramel";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  coral: "bg-wrapper-coral-dark text-canvas-cream hover:bg-[#a12f36]",
  plum: "bg-plum-ink text-canvas-cream hover:bg-monster-plum",
  cream: "bg-sugar-cream text-plum-ink hover:bg-canvas-cream",
  mint: "bg-mint-glow text-plum-ink hover:bg-[#6cb889]",
  caramel: "bg-caramel-drip text-plum-ink hover:bg-[#cc843c]",
};

interface TactileButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const SIZE_STYLES = {
  sm: "px-3.5 py-2 text-sm rounded-xl shadow-[0_4px_0_#311832]",
  md: "px-5 py-3 text-base rounded-2xl shadow-[0_5px_0_#311832]",
  lg: "px-6 py-3.5 text-lg rounded-2xl shadow-[0_6px_0_#311832]",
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
      className={`sim-tactile inline-flex cursor-pointer items-center justify-center gap-2 border-[3px] border-plum-ink font-display font-bold leading-none disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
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
  const classes = `sim-tactile inline-flex cursor-pointer items-center justify-center gap-2 border-[3px] border-plum-ink font-display font-bold leading-none ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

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

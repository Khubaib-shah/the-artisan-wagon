import React from "react";
import { LucideIcon, ArrowRight, Loader2 } from "lucide-react";

interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: LucideIcon;
  isLoading?: boolean;
  variant?: "primary" | "outline" | "dark";
  fullWidth?: boolean;
}

export const PremiumButton = ({
  label,
  icon: Icon = ArrowRight,
  isLoading = false,
  variant = "primary",
  fullWidth = true,
  className = "",
  ...props
}: PremiumButtonProps) => {
  const baseClasses = "group relative py-6 flex items-center justify-center gap-4 transition-all duration-700 disabled:opacity-50 overflow-hidden text-[11px] font-black uppercase tracking-[0.4em]";
  
  const variantClasses = {
    primary: "bg-dark-bg text-white hover:bg-primary",
    dark: "bg-dark-bg text-white hover:bg-black",
    outline: "border border-border-gray text-dark-text hover:border-primary hover:text-primary",
  };

  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${fullWidth ? "w-full" : "px-12"} ${className} ${props.disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <span className="relative z-10 flex items-center gap-3">
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : label}
        {!isLoading && Icon && (
          <Icon className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
        )}
      </span>
      {variant === "primary" && (
        <div className="absolute inset-0 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
      )}
    </button>
  );
};

import React from "react";
import { LucideIcon } from "lucide-react";

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon?: LucideIcon;
  options: { value: string | number; label: string }[];
  variant?: "editorial" | "boxed";
  error?: string;
}

export const FormSelect = ({
  label,
  icon: Icon,
  options,
  variant = "editorial",
  className = "",
  error,
  ...props
}: FormSelectProps) => {
  const isEditorial = variant === "editorial";

  const baseStyles = isEditorial
    ? "w-full bg-transparent border-b border-border-gray py-4 text-sm font-bold outline-none focus:border-primary transition-all appearance-none cursor-pointer"
    : "w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium appearance-none bg-white";

  const errorStyles = error ? "border-red-500" : "";
  const iconPadding = Icon && isEditorial ? "pl-8" : Icon ? "pl-12" : "";

  return (
    <div className={`flex flex-col gap-3 group ${className}`}>
      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text group-focus-within:text-primary transition-colors italic">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className={`absolute ${isEditorial ? "left-0 top-4" : "left-4 top-1/2 -translate-y-1/2"} w-4 h-4 text-primary`}
          />
        )}
        <select {...props} className={`${baseStyles} ${errorStyles} ${iconPadding}`}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <span className="text-[9px] text-red-500 uppercase font-black">
          {error}
        </span>
      )}
    </div>
  );
};

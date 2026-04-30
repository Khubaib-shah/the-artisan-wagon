import React from "react";
import { LucideIcon } from "lucide-react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  variant?: "editorial" | "boxed";
  isTextArea?: boolean;
  rows?: number;
}

export const FormInput = ({
  label,
  icon: Icon,
  error,
  variant = "editorial",
  isTextArea = false,
  className = "",
  ...props
}: FormInputProps) => {
  const isEditorial = variant === "editorial";

  const baseStyles = isEditorial
    ? "w-full bg-transparent border-b border-border-gray py-3 text-sm font-black uppercase tracking-widest outline-none focus:border-primary transition-all placeholder:text-border-gray/50"
    : "w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium bg-white";

  const errorStyles = error ? "border-red-500" : "";
  const iconPadding = Icon && isEditorial ? "pl-8" : Icon ? "pl-12" : "";

  return (
    <div className={`flex flex-col  group ${className}`}>
      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text group-focus-within:text-primary transition-colors italic">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className={`absolute ${isEditorial ? "left-0 top-4" : "left-4 top-1/2 -translate-y-1/2"} w-4 h-4 text-primary`}
          />
        )}
        {isTextArea ? (
          <textarea
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            className={`${baseStyles} ${errorStyles} ${iconPadding}`}
          />
        ) : (
          <input
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
            className={`${baseStyles} ${errorStyles} ${iconPadding}`}
          />
        )}
      </div>
      {error && (
        <span className="text-[9px] text-red-500 uppercase font-black">
          {error}
        </span>
      )}
    </div>
  );
};

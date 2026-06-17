import React from "react";

const Button = ({
  children,
  type = "button",
  onClick,
  className = "",
  disabled = false,
  isLoading = false,
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`relative w-full py-3 px-6 rounded-xl font-semibold tracking-wide text-white transition-all duration-300 transform active:scale-98 overflow-hidden select-none ${
        disabled || isLoading
          ? "bg-slate-400 dark:bg-slate-700 cursor-not-allowed opacity-75"
          : "bg-gradient-to-r from-violet-600 to-rose-500 hover:from-violet-500 hover:to-rose-400 dark:from-brand dark:to-accent-pink dark:hover:from-brand-light dark:hover:to-accent-pink shadow-lg shadow-violet-400/25 dark:shadow-brand/20 hover:shadow-xl hover:shadow-violet-400/40 dark:hover:shadow-brand/40 hover:-translate-y-0.5 active:translate-y-0"
      } ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading && (
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </span>
      {/* Background radial gradient overlay on hover */}
      <span className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-brand-light to-accent-pink opacity-0 hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
};

export default Button;

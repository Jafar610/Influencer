import React from 'react';

const SelectField = ({
  label,
  id,
  value,
  onChange,
  options = [],
  icon: Icon,
  error,
  required = false,
  ...props
}) => {
  return (
    <div className="w-full mb-4 group">
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 transition-colors duration-200 group-focus-within:text-brand-light dark:group-focus-within:text-accent-cyan"
        >
          {label} {required && <span className="text-accent-pink">*</span>}
        </label>
      )}
      <div className="relative rounded-xl transition-all duration-300">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-light dark:group-focus-within:text-accent-cyan transition-colors duration-300">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <select
          id={id}
          value={value}
          onChange={onChange}
          required={required}
          className={`w-full block ${
            Icon ? 'pl-11' : 'pl-4'
          } pr-10 py-3 rounded-xl border bg-white/40 dark:bg-darkBg-card/45 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 backdrop-blur-md focus:outline-none focus:ring-2 transition-all duration-300 appearance-none cursor-pointer ${
            error
              ? 'border-accent-pink focus:border-accent-pink focus:ring-accent-pink/20'
              : 'border-slate-200/80 dark:border-darkBg-border focus:border-brand dark:focus:border-brand-neon focus:ring-brand/20 dark:focus:ring-brand-neon/20'
          }`}
          {...props}
        >
          <option value="" disabled className="bg-white dark:bg-darkBg-card text-slate-400">
            Select {label || 'an option'}
          </option>
          {options.map((option) => {
            const optVal = typeof option === 'object' ? option.value : option;
            const optLabel = typeof option === 'object' ? option.label : option;
            return (
              <option key={optVal} value={optVal} className="bg-white dark:bg-darkBg-card text-slate-800 dark:text-slate-100">
                {optLabel}
              </option>
            );
          })}
        </select>
        {/* Custom Dropdown Arrow */}
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
          <svg
            className="h-4 w-4 transform transition-transform duration-200 group-focus-within:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="mt-1 text-xs text-accent-pink font-medium flex items-center gap-1 animate-pulse">
          <span>●</span> {error}
        </p>
      )}
    </div>
  );
};

export default SelectField;

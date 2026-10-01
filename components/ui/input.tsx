import React, { forwardRef } from "react";

type InputProps = {
  id?: string;
  name?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  className?: string;
  accept?: string;
  value?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    name,
    placeholder,
    type = "text",
    required,
    className,
    accept,
    value,
    onBlur,
    onChange,
  },
  ref,
) {
  return (
    <input
      id={id}
      className={`w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 pr-11 text-white outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 ${className ?? ""}`}
      name={name}
      placeholder={placeholder}
      type={type}
      required={required ?? false}
      accept={accept}
      value={value}
      onChange={onChange}
      ref={ref}
      onBlur={onBlur}
    />
  );
});

export default Input;

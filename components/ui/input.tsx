import React from "react";

type InputProps = {
  id?: string;
  name?: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  required?: boolean;
  className?: string;
  accept?: string;
  value?: string | number | readonly string[];
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(props, ref) {
    const { className, ...inputProps } = props;

    return (
      <input
        {...inputProps}
        ref={ref}
        className={`w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 pr-11 text-white outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 ${className ?? ""}`}
        required={props.required ?? false}
        accept={props.accept || undefined}
        onChange={props.onChange}
        onBlur={props.onBlur}
      />
    );
  },
);

export default Input;

import React from "react";

interface InputProps {
  placeholder?: string;
  type: string;
  name: string;
  value: string;
  className?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input: React.FC<InputProps> = ({
  // placeholder,
  type,
  name,
  value,
  className,
  onChange,
}) => (
  <section className="flex items-center">
    <section className="flex flex-col w-full">
      <section className="space-x-1">
        <label htmlFor="" className="text-white">
          {name}
        </label>
        <span className="text-white">*</span>
      </section>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        // placeholder={placeholder}
        className={`h-12 w-full border-b border-b-gray-500/40  p-2 text-white focus:outline-none focus:ring-2 focus:ring-gray-400 ${className}`}
        required
      />
    </section>
  </section>
);

export default Input;

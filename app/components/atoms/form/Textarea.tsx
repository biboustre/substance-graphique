import React from "react";

interface TextareaProps {
  name: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Textarea: React.FC<TextareaProps> = ({
  name,
  value,
  onChange,
  // placeholder,
}) => (
  <section className="">
    <label htmlFor="" className="text-white">
      Message
    </label>
    <span className="text-white ml-1">*</span>

    <textarea
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      // placeholder={placeholder}
      className=" h-44 w-full rounded border-b border-b-gray-500/40 bg-black p-2 text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
      rows={4}
      required
    />
  </section>
);

export default Textarea;

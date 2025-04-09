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
  placeholder,
}) => (
  <section className="">
    <textarea
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className=" h-44 w-full rounded border-b-2 border-gray-400 bg-black p-2 text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
      rows={4}
      required
    />
  </section>
);

export default Textarea;

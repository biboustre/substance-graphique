// import Image from "next/image";
// import React from "react";
// import Btn from "../atoms/buttons/Btn";

// function FormContact() {
//   return (
//     <section className="md:flex md:justify-around md:items-center md:px-20 md:py-20 bg-neutral-900 text-white">
//       <section>

//       </section>
//       <form action="POST">
//         <input type="text" placeholder="Nom et prénom" />
//         <input type="email" placeholder="Email" />
//         <input type="text" placeholder="Objet" />
//         <textarea placeholder="Message"></textarea>
//         <Btn>Envoyer</Btn>
//       </form>
//     </section>
//   );
// }

// export default FormContact;
"use client";

import React, { useState } from "react";
import Input from "@/app/components/atoms/form/Input";
import Textarea from "@/app/components/atoms/form/Textarea";
import SubmitButton from "@/app/components/atoms/buttons/SubmitButton";
import { useSubmitContactForm } from "@/app/hooks/use_Submit_Contact_Form";
import { submitContactFormData } from "@/app/types/form/submitContactFormData";
import Image from "next/image";

export default function ContactForm() {
  const [formData, setFormData] = useState<submitContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    objet: "",
  });

  const { successMessage, errorMessage, handleSubmit } = useSubmitContactForm(
    "https://formspree.io/"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(formData);
  };

  return (
    <section className="flex w-full flex-col md:flex-row lg:justify-between lg:px-[50px] 2xl:h-[850px] bg-black">
      {/* Section gauche avec texte et informations */}
      <section className={`md:w-1/2 `}>
        <p>SUBSTANCE GRAPHIQUE</p>
        <h1>CONTACTEZ6NOUS</h1>
        <section>
          <p>Laboratoire créatif</p>
          <p>+212 7 70 09 10 84</p>
          <p>contact@substancegraphique.com</p>
        </section>
        <Image
          src="/images/contact/pill contact.webp"
          alt="pilule"
          width={300}
          height={300}
        />
      </section>

      <section className=" p-5 md:w-1/2 md:p-10 xl:p-12 relative">
        <form
          onSubmit={onSubmit}
          className="space-y-6 xl:w-full 2xl:space-y-20"
        >
          <div className="flex space-x-4">
            <div className="w-1/2">
              <Input
                placeholder="Nom"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="bg-transparent"
              />
            </div>
            <div className="w-1/2">
              <Input
                placeholder="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="bg-transparent"
              />
            </div>
          </div>
          <Input
            placeholder="Objet"
            type="text"
            name="objet"
            value={formData.objet}
            onChange={handleChange}
            className="bg-transparent"
          />

          <select defaultValue="" className="bg-black border-b border-b-slate-50  text-white  p-2">
            <option value="" disabled hidden>
              Sélectionnez une option
            </option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>

          <Textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
          />
          <SubmitButton text="Envoyer un message" />
        </form>
        {successMessage && (
          <div className="mt-4 text-green-500">{successMessage}</div>
        )}
        {errorMessage && (
          <div className="mt-4 text-red-500">{errorMessage}</div>
        )}
      </section>
    </section>
  );
}

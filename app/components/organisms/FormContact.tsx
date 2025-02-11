"use client";

import React, { useState } from "react";
import Input from "@/app/components/atoms/form/Input";
import Textarea from "@/app/components/atoms/form/Textarea";
import SubmitButton from "@/app/components/atoms/buttons/SubmitButton";
import { useSubmitContactForm } from "@/app/hooks/use_Submit_Contact_Form";
import { submitContactFormData } from "@/app/types/form/submitContactFormData";
import Image from "next/image";
import TitleMain from "../atoms/TitleMain";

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
    <section className="flex flex-col md:flex-row md:h-screen pt-20 bg-black lg:px-10">
      <section className={` text-white flex flex-col mx-auto lg:w-2/5`}>
        <p>SUBSTANCE GRAPHIQUE</p>
        <TitleMain title="CONTACTEZ-NOUS" className="text-start"/>
        <section>
          <p>Laboratoire créatif</p>
          <p>+212 7 70 09 10 84</p>
          <p>contact@substancegraphique.com</p>
        </section>
        <Image
          src="/images/contact/pill contact.webp"
          alt="pilule"
          width={500}
          height={500}
        />
      </section>

      <section className="relative lg:w-3/5 lg:px-">
        <form
          onSubmit={onSubmit}
          className="space-y-6 md:w-full 2xl:space-y-20 "
        >
          <div className="flex gap-4">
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

          <select
            defaultValue=""
            className="bg-black border-b border-b-slate-50  text-white  p-2"
          >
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
          <SubmitButton text="Envoyer un message" className="w-"/>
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

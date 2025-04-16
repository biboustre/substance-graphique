"use client";

import React, { useState } from "react";
import Input from "@/app/components/atoms/form/Input";
import Textarea from "@/app/components/atoms/form/Textarea";
import SubmitButton from "@/app/components/atoms/buttons/SubmitButton";
import { useSubmitContactForm } from "@/app/hooks/use_Submit_Contact_Form";
import { submitContactFormData } from "@/app/types/form/submitContactFormData";
import Image from "next/image";
import TitleMain from "../atoms/titles/TitleMain";
import datas from "@/app/data/datas";

export default function ContactForm() {
  const [formData, setFormData] = useState<submitContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    option: "",
    message: "",
    objet: "",
  });

  const { successMessage, errorMessage, handleSubmit } = useSubmitContactForm(
    "https://formspree.io/f/xjkybywb"
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(formData);
  };

  return (
    <section className="md:h-auto pt-20 bg-black lg:px-10">
      <section className="flex flex-col md:flex-row  max-w-[1300px] mx-auto md:px-5 lg:px-0">
        <section className={` text-white flex flex-col mx-auto items-center text-center md:items-start md:text-start lg:w-2/5 `}>
          <p className="2xl:text-xl">{datas.contact.contactInfos.substance}</p>
          <TitleMain
            title={datas.contact.contactInfos.title}
            className="text-start"
          />
          <section>
            {datas.contact.contactInfos.infos.map((info, index) => (
              <p className="2xl:text-xl" key={index}>{info}</p>
            ))}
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
            className="flex flex-col gap-10 md:w-full 2xl:gap-14"
          >
            <section className="flex gap-4">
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
            </section>
            <Input
              placeholder="Objet"
              type="text"
              name="objet"
              value={formData.objet}
              onChange={handleChange}
              className="bg-transparent"
            />

            <section className="flex flex-col">
              <label htmlFor="options" className="text-slate-400">
                Sélectionnez une option <span className="text-white">*</span>
              </label>
              <select
                name="option"
                value={formData.option}
                onChange={handleChange}
                className="bg-black border-b border-b-slate-50 text-white p-2"
                required
              >
                <option value="" disabled>
                  -- Sélectionnez une option --
                </option>
                {datas.contact.contactForm.options.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </section>

            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
            />
            <SubmitButton className="mx-auto md:mx-0 mb-20 md:mb-0" text="Envoyer" />
          </form>
          {successMessage && (
            <p className="mt-4 text-green-500">{successMessage}</p>
          )}
          {errorMessage && (
            <p className="mt-4 text-red-500">{errorMessage}</p>
          )}
        </section>
      </section>
    </section>
  );
}

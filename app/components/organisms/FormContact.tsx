'use client';

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Input from "@/app/components/atoms/form/Input";
import Textarea from "@/app/components/atoms/form/Textarea";
import SubmitButton from "@/app/components/atoms/buttons/SubmitButton";
import { useSubmitContactForm } from "@/app/hooks/use_Submit_Contact_Form";
import { submitContactFormData } from "@/app/types/form/submitContactFormData";
import Image from "next/image";
import TitleMain from "../atoms/titles/TitleMain";
import datas from "@/app/data/datas";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

type IconKey = "FaMapMarkerAlt" | "FaPhone" | "FaEnvelope";
const icons: Record<IconKey, React.JSX.Element> = {
  FaMapMarkerAlt: <FaMapMarkerAlt className="text-xl" />,
  FaPhone: <FaPhone className=" text-xl" />,
  FaEnvelope: <FaEnvelope className=" text-xl" />,
};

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

  // Animation pour la colonne infos
  const refInfos = useRef<HTMLDivElement>(null);
  const inViewInfos = useInView(refInfos, { once: true, margin: "-20% 0px" });

  // Animation pour la colonne formulaire
  const refForm = useRef<HTMLDivElement>(null);
  const inViewForm = useInView(refForm, { once: true, margin: "-20% 0px" });

  return (
    <section className="md:h-auto pt-20 bg-black lg:px-10 font-montserrat">
      <section className="flex flex-col md:flex-row max-w-[1500px] mx-auto md:px-5 lg:px-0">
        {/* Colonne infos */}
        <motion.section
          ref={refInfos}
          initial="hidden"
          animate={inViewInfos ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
            hidden: {},
          }}
          className="text-white flex flex-col gap-y-10 mx-auto items-center text-center md:items-start md:text-start lg:w-2/5"
        >
          <motion.p
            className="lg:text-xl 2xl:text-xl text-gray-500"
            initial={{ opacity: 0, y: 60 }}
            animate={inViewInfos ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {datas.contact.contactInfos.substance}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={inViewInfos ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <TitleMain
              title={datas.contact.contactInfos.title}
              className="text-start lg:text-7xl"
            />
          </motion.div>
          <motion.section
            className="flex flex-col items-center md:items-start gap-4"
            initial="hidden"
            animate={inViewInfos ? "visible" : "hidden"}
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
              hidden: {},
            }}
          >
            {datas.contact.contactInfos.infos.map((info, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 text-gray-500"
                initial={{ opacity: 0, y: 60 }}
                animate={inViewInfos ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.25 + index * 0.12 }}
              >
                {icons[info.icon as IconKey]}
                <p className="2xl:text-xl">{info.text}</p>
              </motion.div>
            ))}
          </motion.section>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={inViewInfos ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <Image
              src="/images/contact/pill contact.webp"
              alt="pilule"
              width={500}
              height={500}
            />
          </motion.div>
        </motion.section>

        {/* Colonne formulaire */}
        <motion.section
          ref={refForm}
          initial="hidden"
          animate={inViewForm ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.13 } },
            hidden: {},
          }}
          className="relative lg:w-3/5"
        >
          <motion.form
            onSubmit={onSubmit}
            className="flex flex-col gap-10 pl-4 md:w-full 2xl:gap-14"
            initial="hidden"
            animate={inViewForm ? "visible" : "hidden"}
            variants={{
              visible: { transition: { staggerChildren: 0.13 } },
              hidden: {},
            }}
          >
            <motion.section
              className="flex gap-4"
              initial="hidden"
              animate={inViewForm ? "visible" : "hidden"}
              variants={{
                visible: { transition: { staggerChildren: 0.13 } },
                hidden: {},
              }}
            >
              <motion.div
                className="w-1/2"
                initial={{ opacity: 0, y: 60 }}
                animate={inViewForm ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                <Input
                  type="text"
                  name="Nom"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="bg-transparent"
                />
              </motion.div>
              <motion.div
                className="w-1/2"
                initial={{ opacity: 0, y: 60 }}
                animate={inViewForm ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.18 }}
              >
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-transparent"
                />
              </motion.div>
            </motion.section>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={inViewForm ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <Input
                type="text"
                name="objet"
                value={formData.objet}
                onChange={handleChange}
                className="bg-transparent"
              />
            </motion.div>
            <motion.section
              className="flex flex-col"
              initial={{ opacity: 0, y: 60 }}
              animate={inViewForm ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.32 }}
            >
              <label htmlFor="options" className="text-white">
                Sélectionnez une option <span className="">*</span>
              </label>
              <select
                name="option"
                value={formData.option}
                onChange={handleChange}
                className="bg-black border-b border-b-slate-500/40 text-gray-500 p-2"
                required
              >
                <option value="" disabled>
                  Sur quel sujet voulez-vous échanger ?
                </option>
                {datas.contact.contactForm.options.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </motion.section>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={inViewForm ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.39 }}
            >
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={inViewForm ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.46 }}
            >
              <SubmitButton
                className=" mx-auto md:mx-0 mb-20 md:mb-0"
                text="Envoyer"
              />
            </motion.div>
          </motion.form>
          {successMessage && (
            <motion.p
              className="mt-4 text-green-500"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {successMessage}
            </motion.p>
          )}
          {errorMessage && (
            <motion.p
              className="mt-4 text-red-500"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {errorMessage}
            </motion.p>
          )}
        </motion.section>
      </section>
    </section>
  );
}

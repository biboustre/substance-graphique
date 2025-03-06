import { submitContactFormData } from "@/app/types/form/submitContactFormData";
  
  export const submitContactForm = async (url: string, formData: submitContactFormData) => {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
  
      if (!response.ok) {
        throw new Error("Une erreur est survenue. Veuillez réessayer.");
      }
  
      return "Votre message a bien été envoyé !";
    } catch (error) {
      console.error("Error:", error);
      throw new Error("Une erreur est survenue. Veuillez réessayer.");
    }
  };
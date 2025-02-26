import React from "react";
import ScrollingText from "../features/ScrollingText";

interface TitleProps {
  title: string;
}

interface SectionMentionProps {
  title: string;
  cat: string;
  description?: string;
  children?: React.ReactNode;
}

function MentionLégale() {
  const Title: React.FC<TitleProps> = ({ title }) => {
    return <h1 className="text-4xl font-bold">{title}</h1>;
  };

  const SectionMention: React.FC<SectionMentionProps> = ({
    title,
    cat,
    description,
    children,
  }) => {
    return (
      <section>
        <p>{cat}</p>
        <Title title={title} />
        <p>{description}</p>
        {children}
      </section>
    );
  };

  return (
    <section className="bg-black text-white px-4 ">
      <section className="py-56 flex flex-col gap-20">
        <SectionMention
          cat="Vos données"
          title="Mentions légales"
          description="Les informations recueillies via le formulaire de contact du site jonathanblanc.com sont destinées exclusivement à l'usage de l'administrateur du site, Jonathan Blanc, et ne seront en aucun cas dévoilées, ni transmises à une tierce partie, commerciale ou non.En application de la loi N°78-17 du 6 janvier 1978 relative à votre liberté informatique, vous disposez des droits d'accès, d'opposition et de correction de l'intégralité de vos données personnelles. Pour faire recours à une rectification ou à une suppression définitive, adressez-vous à l'administrateur du site."
        />
        <SectionMention
          cat="Vos données"
          title="Mentions légales"
          description="Les informations recueillies via le formulaire de contact du site jonathanblanc.com sont destinées exclusivement à l'usage de l'administrateur du site, Jonathan Blanc, et ne seront en aucun cas dévoilées, ni transmises à une tierce partie, commerciale ou non.En application de la loi N°78-17 du 6 janvier 1978 relative à votre liberté informatique, vous disposez des droits d'accès, d'opposition et de correction de l'intégralité de vos données personnelles. Pour faire recours à une rectification ou à une suppression définitive, adressez-vous à l'administrateur du site."
        />
        <SectionMention cat="l'admin" title="Résponsable de la publication">
          <p>
            Jonathan Blanc <br />
          </p>
          <p>contact@jonathanblanc.com</p>
          <p>Siret : 52781621900036</p>
        </SectionMention>
      </section>

      <ScrollingText text="mentions légales - " />
    </section>
  );
}

export default MentionLégale;

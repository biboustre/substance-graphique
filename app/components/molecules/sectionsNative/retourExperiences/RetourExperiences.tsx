import React from 'react';
import Carrousel from '@/app/features/carrousel/Carrousel';
import dataTextes from '@/app/data/dataTextes';

const RetourExperiences: React.FC = () => {
  const texts = dataTextes.home.retourExperiences.textes.map(item => item.text);
 
  return (
    <section className='overflow-hidden h-[70vh] bg-black flex flex-col gap-20 py-20'>
      <h1 className="text-5xl text-center md:text-7xl uppercase font-bigNoodle text-white">retour d&apos;expériences</h1>
      <Carrousel texts={texts} />
    </section>
  );
};

export default RetourExperiences;
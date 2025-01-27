import React from 'react';
import Carrousel from '@/app/features/carrousel/Carrousel';

const RetourExperiences: React.FC = () => {
  const images = [
    '/images/native/cerveau-aptitudes.webp',
    '/images/native/oeil-formation.webp',
    '/images/native/goutte-echantillon.webp',
    '/images/native/portable-QR.webp',
    '/images/native/eclaboussure-impression.webp',
  ];

  return (
    <section className='overflow-hidden h-[70vh] bg-black py-20'>
      <h1 className="text-5xl text-center md:text-7xl uppercase font-bigNoodle text-white">retour d&apos;expériences</h1>
      <Carrousel images={images} />
    </section>
  );
};

export default RetourExperiences;
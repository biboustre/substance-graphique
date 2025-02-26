'use client'

import React from 'react'
import data from "@/app/data/datas";
import CardsAperçuProposition from '../sectionImpression/aperçuProposition/CardsAperçuProposition'
import TitleMain from '../../atoms/TitleMain';
import SlideUpReveal from '@/app/features/SlideUpReveal';

function AperçuPortfolio() {
  return (
    <SlideUpReveal className='bg-black py-10 '>
        <TitleMain title={data.echantillions.title} className='bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent'/>
        <section className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 py-32 items-center ">
        {data.echantillions.contentCards.map((card, index) => (
          <CardsAperçuProposition
            key={index}
            index={index}
            src={card.src}
            alt={card.alt}
            title={card.title}
            text={card.text}
          />
        ))}
      </section>
    </SlideUpReveal>
    
  )
}

export default AperçuPortfolio
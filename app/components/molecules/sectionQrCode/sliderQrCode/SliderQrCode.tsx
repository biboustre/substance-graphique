import React from 'react'
// import dataTextes from '@/app/data/dataTextes';
import Carousel from '@/app/features/carrousel/Carrousel';

function SliderQrCode() {
    // const cards = dataTextes.home.retourExperiences.cards.map(card => img.imgSrc);
 
    return (
      <section className={`overflow-hidden h-auto flex flex-col gap-20 py-20 `}>
        <Carousel>
          {/* {images.map((img, index) => (
            <ItemsSliderQrCode
              key={index}
              title={img.title}
              iconSrc={img.iconSrc}
              altIcon={img.altIcon}
              subtitle={img.subtitle}
              text={img.text}
              imgSrc={img.imgSrc}
              alt={img.alt}
            />
          ))} */}
        </Carousel>
      </section>
    );
}

export default SliderQrCode
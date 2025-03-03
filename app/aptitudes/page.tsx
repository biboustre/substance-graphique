import React from 'react'
import BannerMain from '../components/molecules/banner/BannerMain'
import datas from '../data/datas'
// import Skillz from '../components/molecules/sectionAptitude/Skillz'
import HorizontalScrollSection from '../components/molecules/sectionAptitude/Skillz'

export default function Aptitude() {
  return (
    <>
      <BannerMain
        title={datas.aptitudes.banner.title}
        bgSrc={datas.aptitudes.banner.bgSrc}
        alt={datas.aptitudes.banner.alt}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      {/* <Skillz /> */}
      <HorizontalScrollSection />
    </>
  )
}

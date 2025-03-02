import React from 'react'
import BannerMain from '../components/molecules/banner/BannerMain'
import datas from '../data/datas'

export default function Aptitude() {
  return (
    <>
      <BannerMain
        title={datas.aptitudes.banner.title}
        bgSrc={datas.aptitudes.banner.bgSrc}
      />
    </>
  )
}

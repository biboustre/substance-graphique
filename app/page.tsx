import BannerHomeMidMain from "./components/molecules/bannerMainNative/BannerHomeMidMain";
import BannerHomeTopMain from "./components/molecules/banner/BannerHomeTopMain";

function Home() {
  return (
    <>
      <BannerHomeTopMain
        title="le laboratoire qui détient votre identité visuelle"
        text="l'alchimie de l'image"
        videoSrc="/videos/bannerHome.mp4"
      />
      <BannerHomeMidMain
        bgSrc="/images/img-pages/native/backgroundIdentite.webp"
        title="identité"
        subtitle="l'alchimie de l'image"
        text="l'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'imagel'alchimie de l'image"
        href="/services"
        imgSrc="/images/img-pages/native/identité.webp"
      />
    </>
  );
}

export default Home;

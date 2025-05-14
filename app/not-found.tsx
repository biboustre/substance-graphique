import React from "react";
import Link from "next/link";

const Custom404: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen  text-white">
      {/* Vidéo de fond */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="size-full absolute inset-0 object-cover"
      >
        <source src="/videos/error-404.mp4" type="video/mp4" />
      </video>

      {/* Contenu de la page */}
      <Link href="/" className="px-6 py-3 absolute top-[90%] bg-slate-700/50 text-white rounded-full hover:bg-slate-700/70 font-bigNoodle text-xl tracking-wider transition">
          Retour à l&apos;accueil
      </Link>
    </div>
  );
};

export default Custom404;
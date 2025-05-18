import React from "react";
import { FaFacebookF, FaInstagram, FaBehance } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SocialIconProps {
  icon: string;
  href: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ icon, href }) => {
  const pathname = usePathname();
  const isAptitudesPage = pathname === "/aptitudes";

  const renderIcon = () => {
    switch (icon) {
      case "facebook":
        return <FaFacebookF size={34} />;
      case "instagram":
        return <FaInstagram size={34} />;
      case "behance":
        return <FaBehance size={34} />;
      default:
        return null;
    }
  };

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={isAptitudesPage ? "rotate-90" : ""}
    >
      <figure className="cursor-pointer text-white hover:text-pink-500/50 transition duration-300">
        {renderIcon()}
      </figure>
    </Link>
  );
};

export default SocialIcon;

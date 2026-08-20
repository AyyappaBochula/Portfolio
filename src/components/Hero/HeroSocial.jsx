import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const socials = [
  {
    icon: <FaGithub />,
    link: "https://github.com/ayyappabochula",
    color: "hover:text-black dark:hover:text-white",
  },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/ayyappa-bochula-3a764a317/",
    color: "hover:text-[#0A66C2]",
  },
  {
    icon: <FaInstagram />,
    link: "https://instagram.com/ayyappa_bochula",
    color: "hover:text-[#E4405F]",
  },
];

export default function HeroSocial() {
  return (
    <div className="flex items-center gap-4">
      {socials.map((item, i) => (
        <motion.a
          key={i}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -5, scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className={`
            w-11 h-11 rounded-full flex items-center justify-center text-lg
            bg-white border border-slate-200 shadow-md
            dark:bg-white/10 dark:border-white/10 dark:shadow-none
            text-slate-700 dark:text-slate-200
            transition-all duration-300 ${item.color}
          `}
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
}
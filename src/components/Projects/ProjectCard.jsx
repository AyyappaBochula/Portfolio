import { motion } from "framer-motion";
import { FaGithub, FaStar } from "react-icons/fa";

export default function ProjectCard({
  image,
  title,
  description,
  tech,
  featured,
  github,
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className={`group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg hover:shadow-2xl
      dark:bg-white/5 dark:border-white/10 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${
          featured ? "h-80 md:h-[420px]" : "h-56"
        }`}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {featured && (
          <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-violet-700">
            <FaStar className="text-yellow-500" />
            Featured Project
          </div>
        )}

        <h3 className="absolute bottom-6 left-6 text-3xl font-bold text-white">
          {title}
        </h3>
      </div>

      {/* Content */}
      <div className={`${featured ? "p-8" : "p-6"}`}>
        <p className="text-slate-600 dark:text-slate-400 leading-7">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"
            >
              {item}
            </span>
          ))}
        </div>

        {/* GitHub Button */}
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-black dark:border-white/10"
        >
          <FaGithub size={18} />
          View Source Code
        </a>
      </div>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { FaReact, FaDatabase, FaRocket } from "react-icons/fa";
import { SiDjango } from "react-icons/si";
import HeroSocial from "./HeroSocial";
import profile from "../../assets/images/profile.png";


export default function Hero() {
  return (
    <section id="home" className="scroll-mt-28 relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-16 left-0 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: .8 }}
          className="text-center lg:text-left"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-violet-600 dark:text-violet-300 font-medium">
            Fresher • Open to Work
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mt-6 leading-tight">
            Hi, I'm
            <span className="block bg-gradient-to-r from-violet-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Ayyappa Bochula
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl mt-4 text-slate-600 dark:text-slate-300 font-medium">
            Python • React • Django • SQL Developer
          </h2>

          <p className="mt-6 text-slate-500 dark:text-slate-400 leading-8 max-w-xl mx-auto lg:mx-0">
            Passionate Full Stack Developer building modern, responsive web applications using React, Django REST Framework and MYSQL.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:scale-105 transition"
            >
              View Projects
            </a>

         
            <a
  href="/Resume.pdf"
  download="Ayyappa_Bochula_Resume.pdf"
  className="px-7 py-3 rounded-full font-semibold
             bg-white text-slate-700 border border-slate-200 shadow-md
             hover:border-violet-500 hover:text-violet-600 hover:shadow-lg
             dark:bg-white/10 dark:text-white dark:border-white/10 dark:shadow-none
             dark:hover:bg-white/15
             transition-all duration-300"
>
  Download Resume
</a>
          </div>

          {/* Social Icons BELOW Buttons */}
          <div className="mt-6 flex justify-center lg:justify-start">
            <HeroSocial />
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: .8 }}
          className="flex justify-center"
        >
          <div className="relative w-[330px] h-[330px] md:w-[430px] md:h-[430px]">

            {/* Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-violet-400/20"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-5 rounded-full border border-cyan-400/20 border-dashed"
            />

            {/* Glow */}
            <div className="absolute inset-10 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-400/20 blur-3xl" />

            {/* Profile */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-12 rounded-full bg-gradient-to-br from-violet-600 to-cyan-400 p-[3px] shadow-[0_20px_60px_rgba(124,58,237,.35)]"
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-slate-900">
                <img
                  src={profile}
                  alt="Ayyappa"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Floating Cards */}
            <TechCard
              icon={<FaRocket className="text-orange-500" />}
              title="10+ Projects"
              sub="Realtime"
              className="top-4 -left-6"
            />

            <TechCard
              icon={<SiDjango className="text-green-600" />}
              title="Django DRF"
              sub="Backend"
              className="top-4 -right-6"
              delay={.5}
            />

            <TechCard
              icon={<FaReact className="text-cyan-500" />}
              title="React"
              sub="Frontend"
              className="bottom-4 -left-6"
              delay={1}
            />

            <TechCard
              icon={<FaDatabase className="text-violet-500" />}
              title="SQL"
              sub="MYSQL"
              className="bottom-4 -right-6"
              delay={1.5}
            />

          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TechCard({ icon, title, sub, className, delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, delay }}
      whileHover={{ scale: 1.05 }}
      className={`absolute ${className} glass rounded-2xl px-3 py-2 w-36 shadow-lg`}
    >
      <div className="flex items-center gap-2">
        <div className="text-lg">{icon}</div>
        <div>
          <p className="text-xs font-bold">{title}</p>
          <p className="text-[10px] text-slate-500">{sub}</p>
        </div>
      </div>
    </motion.div>
  );
}
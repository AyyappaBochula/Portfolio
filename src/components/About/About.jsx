

import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaEnvelope,
  FaBriefcase,
} from "react-icons/fa";
import StatsCard from "./StatsCard";

export default function About() {
  return (
<section id="about" className="scroll-mt-28 pt-24 pb-12 ">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="px-4 py-2 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 text-sm font-semibold tracking-wide">
            ABOUT ME
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
            Passionate Developer Building
            <span className="block bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              Modern Digital Experiences
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-slate-600 dark:text-slate-400 leading-8">
            I'm a passionate Full Stack Developer specializing in React, Django
            REST Framework and MySQL. I enjoy creating elegant,
            responsive and scalable web applications with clean UI and robust backend architecture.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* Left Card */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-200 bg-white shadow-lg p-8
                       dark:bg-white/5 dark:border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xl font-bold">
                AB
              </div>
              <div>
                <h3 className="text-2xl font-bold">Ayyappa Bochula</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Full Stack Developer
                </p>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-8 mb-5">
              As a fresher, I've built multiple real-time applications using
              **React**, **Django REST Framework**, **Tailwind CSS** and
              **MySQL**. I love transforming ideas into clean, responsive
              and user-friendly digital products.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-8 mb-7">
              My goal is to join a collaborative team where I can contribute,
              continuously learn modern technologies, and build impactful
              software with high-quality code.
            </p>

            {/* Skills */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                "React & Tailwind",
                "Django REST API",
                "MySQL",
                "Responsive Design",
              ].map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2
                             dark:bg-white/5"
                >
                  <FaCheckCircle className="text-violet-500 text-sm" />
                  <span className="text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>

            {/* Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoCard
                icon={<FaMapMarkerAlt />}
                title="Location"
                value="Hyderabad"
              />
              <InfoCard
                icon={<FaBriefcase />}
                title="Status"
                value="Open to Work"
                green
              />
              <InfoCard
                icon={<FaEnvelope />}
                title="Email"
                value="ayyappabochula43@gmail.com"
              />
              <InfoCard
                icon={<FaCheckCircle />}
                title="Experience"
                value="10+ Projects"
              />
            </div>
          </motion.div>

          {/* Right Side */}
          <div className="space-y-6">

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <StatsCard value="10+" label="Projects" delay={0.1} />
              <StatsCard value="100%" label="Responsive" delay={0.2} />
              <StatsCard value="React" label="Frontend" delay={0.3} />
              <StatsCard value="Django" label="Backend" delay={0.4} />
            </div>

            {/* Why Hire Me */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-slate-200 bg-white shadow-lg p-7
                         dark:bg-white/5 dark:border-white/10"
            >
              <h3 className="text-2xl font-bold mb-5">
                Why Hire Me?
              </h3>

              <div className="space-y-4">
                {[
  "Strong foundation in React & Django Full Stack Development",
  "Experience building REST APIs using Django REST Framework",
  "Responsive and modern UI using Tailwind CSS",
  "Good understanding of SQL & MySQL database design",
  "Built automation tools using Selenium & Tesseract OCR",
  "Completed a Software Development Internship at Infosys Springboard"
].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 mt-1" />
                    <p className="text-slate-600 dark:text-slate-400 leading-7">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, value, green }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5">
      <div className="flex items-center gap-2 mb-2">
        <span className={`${green ? "text-green-500" : "text-violet-500"}`}>
          {icon}
        </span>
        <p className="text-xs uppercase tracking-wide text-slate-500">
          {title}
        </p>
      </div>

      <h4
        className={`font-semibold text-sm break-words ${
          green ? "text-green-500" : ""
        }`}
      >
        {value}
      </h4>
    </div>
  );
}
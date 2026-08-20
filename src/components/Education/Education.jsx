import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaAward,
} from "react-icons/fa";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    college: "Acharya Nagarjuna University",
    year: "2023 – 2025",
    score: "CGPA: 8.02",
    location: "Guntur, Andhra Pradesh",
    color: "from-violet-500 to-purple-600",
  },
  {
    degree: "Bachelor of Science (B.Sc - MPCs)",
    college: "SVKP & Dr. K.S. Raju Arts and Science College",
    year: "2020 – 2023",
    score: "CGPA: 8.82",
    location: "Penugonda, Andhra Pradesh",
    color: "from-cyan-500 to-blue-500",
  },
  {
    degree: "Intermediate (MPC)",
    college: "SVKP and PV Jr College",
    year: "2018 – 2020",
    score: "CGPA: 9.57",
    location: "Penugonda, Andhra Pradesh",
    color: "from-emerald-500 to-green-600",
  },
  {
    degree: "Secondary School (SSC)",
    college: "Sri Siddhartha English Medium High School",
    year: "2017 – 2018",
    score: "CGPA: 10.0",
    location: "Ravulapalem, Andhra Pradesh",
    color: "from-orange-500 to-red-500",
  },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-28 py-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex px-4 py-2 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 text-sm font-semibold">
            EDUCATION
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6">
            My Academic
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {" "}Journey
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-400 leading-8">
            My educational journey reflects a strong foundation in computer science,
            mathematics and software development, preparing me for a career in Full Stack Development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-violet-500 via-cyan-400 to-emerald-500 -translate-x-1/2" />

          <div className="space-y-10">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative flex ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                } justify-start`}
              >
                {/* Dot */}
                <div className="hidden md:flex absolute left-1/2 top-10 -translate-x-1/2 w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-violet-500 items-center justify-center shadow-lg z-10">
                  <FaGraduationCap className="text-violet-600" />
                </div>

                {/* Card */}
                <div className="w-full md:w-[45%] rounded-3xl border border-slate-200 bg-white shadow-lg p-6 dark:bg-white/5 dark:border-white/10 hover:shadow-2xl transition duration-300">

                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl shadow-md`}>
                      <FaGraduationCap />
                    </div>

                    <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 text-xs font-semibold">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-7">
                    {item.degree}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 mt-2 font-medium">
                    {item.college}
                  </p>

                  <div className="mt-5 space-y-3 text-sm">

                    <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                      <FaCalendarAlt className="text-violet-500" />
                      {item.year}
                    </div>

                    <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                      <FaMapMarkerAlt className="text-cyan-500" />
                      {item.location}
                    </div>

                    <div className="flex items-center gap-3 font-semibold text-green-600 dark:text-green-400">
                      <FaAward />
                      {item.score}
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Achievement Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 rounded-3xl border border-slate-200 bg-white shadow-xl p-8 dark:bg-white/5 dark:border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

            <div>
              <h3 className="text-3xl font-bold text-violet-600">MCA</h3>
              <p className="text-sm text-slate-500 mt-2">Post Graduation</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-500">8.02</h3>
              <p className="text-sm text-slate-500 mt-2">Current CGPA</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-green-500">2025</h3>
              <p className="text-sm text-slate-500 mt-2">Graduation Year</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-orange-500">3+</h3>
              <p className="text-sm text-slate-500 mt-2">Academic Milestones</p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
// import { motion } from "framer-motion";
// import {
//   FaReact,
//   FaPython,
//   FaGitAlt,
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaDatabase,
// } from "react-icons/fa";
// import {
//   SiDjango,
//   SiTailwindcss,
//   SiPostgresql,
//   SiMysql,
// } from "react-icons/si";

// import SkillCard from "./SkillCard";

// const skills = [
//   {
//     title: "React",
//     level: "75%",
//     icon: <FaReact />,
//     color: "from-cyan-500 to-blue-500",
//   },
//   {
//     title: "JavaScript",
//     level: "80%",
//     icon: <FaJs />,
//     color: "from-yellow-400 to-orange-500",
//   },
//   {
//     title: "Tailwind CSS",
//     level: "60%",
//     icon: <SiTailwindcss />,
//     color: "from-sky-400 to-cyan-500",
//   },
//   {
//     title: "Python",
//     level: "90%",
//     icon: <FaPython />,
//     color: "from-blue-500 to-indigo-600",
//   },
//   {
//     title: "Django",
//     level: "88%",
//     icon: <SiDjango />,
//     color: "from-green-500 to-emerald-600",
//   },
//   {
//     title: "PostgreSQL",
//     level: "78%",
//     icon: <SiPostgresql />,
//     color: "from-indigo-500 to-violet-600",
//   },
//   {
//     title: "MySQL",
//     level: "80%",
//     icon: <SiMysql />,
//     color: "from-blue-400 to-sky-600",
//   },
//   {
//     title: "REST APIs",
//     level: "85%",
//     icon: <FaDatabase />,
//     color: "from-purple-500 to-fuchsia-500",
//   },
//   {
//     title: "Git & GitHub",
//     level: "80%",
//     icon: <FaGitAlt />,
//     color: "from-orange-500 to-red-500",
//   },
//   {
//     title: "HTML5",
//     level: "80%",
//     icon: <FaHtml5 />,
//     color: "from-orange-500 to-red-500",
//   },
//   {
//     title: "CSS3",
//     level: "80%",
//     icon: <FaCss3Alt />,
//     color: "from-blue-500 to-cyan-500",
//   },
// ];

// export default function Skills() {
//   return (
//     <section id="skills" className="pt-12 pb-24">
//       <div className="max-w-7xl mx-auto px-5 lg:px-10">

//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 35 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <span className="px-4 py-2 rounded-full bg-violet-100 text-violet-700
//                            dark:bg-violet-500/10 dark:text-violet-300
//                            text-sm font-semibold">
//             MY SKILLS
//           </span>

//           <h2 className="text-4xl md:text-5xl font-bold mt-6">
//             Technologies 
//             <span className="block bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
//               I Work With
//             </span>
//           </h2>

//           <p className="max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-400 leading-8">
//             A strong foundation in frontend development, backend engineering,
//             database design, and modern development tools used to build scalable
//             full-stack applications.
//           </p>
//         </motion.div>

//         {/* Skills Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
//           {skills.map((skill, index) => (
//             <SkillCard
//               key={skill.title}
//               {...skill}
//               delay={index * 0.08}
//             />
//           ))}
//         </div>

//         {/* Bottom Glass Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.4 }}
//           className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg
//                      dark:bg-white/5 dark:border-white/10"
//         >
//           <div className="grid md:grid-cols-3 gap-6 text-center">

//             <div>
//               <h3 className="text-3xl font-bold text-violet-600">10+</h3>
//               <p className="text-slate-500 mt-2">Real-Time Projects</p>
//             </div>

//             <div>
//               <h3 className="text-3xl font-bold text-cyan-500">2025</h3>
//               <p className="text-slate-500 mt-2">MCA Graduate</p>
//             </div>

//             <div>
//               <h3 className="text-3xl font-bold text-green-500">Full Stack</h3>
//               <p className="text-slate-500 mt-2">React + Django Developer</p>
//             </div>

//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
} from "react-icons/fa";
import {
  SiDjango,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
} from "react-icons/si";

import SkillCard from "./SkillCard";

const skills = [
  {
    title: "React",
    level: "75%",
    icon: <FaReact />,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "JavaScript",
    level: "80%",
    icon: <FaJs />,
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Tailwind CSS",
    level: "60%",
    icon: <SiTailwindcss />,
    color: "from-sky-400 to-cyan-500",
  },
  {
    title: "Python",
    level: "90%",
    icon: <FaPython />,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Django",
    level: "88%",
    icon: <SiDjango />,
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "REST APIs",
    level: "85%",
    icon: <FaDatabase />,
    color: "from-purple-500 to-fuchsia-500",
  },
  {
    title: "PostgreSQL",
    level: "78%",
    icon: <SiPostgresql />,
    color: "from-indigo-500 to-violet-600",
  },
  {
    title: "MySQL",
    level: "80%",
    icon: <SiMysql />,
    color: "from-blue-400 to-sky-600",
  },
  {
    title: "Git & GitHub",
    level: "80%",
    icon: <FaGitAlt />,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "HTML5",
    level: "80%",
    icon: <FaHtml5 />,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "CSS3",
    level: "80%",
    icon: <FaCss3Alt />,
    color: "from-blue-500 to-cyan-500",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 py-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 text-sm font-semibold">
            MY TECH STACK
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
            Skills &
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {" "}Technologies
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-400 leading-8">
            I specialize in developing modern full-stack applications using
            React, Django REST Framework, SQL databases and responsive UI
            technologies.
          </p>
        </motion.div>

        {/* Frontend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h3 className="text-xl font-bold mb-5 text-violet-600 dark:text-violet-300">
            Frontend Development
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {skills.slice(0, 3).map((skill, index) => (
              <SkillCard
                key={skill.title}
                {...skill}
                delay={index * 0.08}
              />
            ))}
          </div>
        </motion.div>

        {/* Backend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h3 className="text-xl font-bold mb-5 text-green-600 dark:text-green-400">
            Backend Development
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {skills.slice(3, 6).map((skill, index) => (
              <SkillCard
                key={skill.title}
                {...skill}
                delay={index * 0.08}
              />
            ))}
          </div>
        </motion.div>

        {/* Database & Tools */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold mb-5 text-cyan-600 dark:text-cyan-400">
            Database & Tools
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
            {skills.slice(6).map((skill, index) => (
              <SkillCard
                key={skill.title}
                {...skill}
                delay={index * 0.08}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom Summary */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 rounded-3xl border border-slate-200 bg-white shadow-xl p-8 dark:bg-white/5 dark:border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

            <div>
              <h3 className="text-3xl font-bold text-violet-600">10+</h3>
              <p className="text-sm text-slate-500 mt-2">
                Real-Time Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-500">11+</h3>
              <p className="text-sm text-slate-500 mt-2">
                Technologies
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-green-500">2025</h3>
              <p className="text-sm text-slate-500 mt-2">
                MCA Graduate
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-orange-500">100%</h3>
              <p className="text-sm text-slate-500 mt-2">
                Responsive Design
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
// import { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react";
// import { FaGithub } from "react-icons/fa";
// import { motion } from "framer-motion";
// import ThemeToggle from "./ThemeToggle";

// const links = [
//   "Home",
//   "About",
//   "Skills",
//   "Projects",
//   "Education",
//   "Contact",
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [active, setActive] = useState("Home");
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const scroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", scroll);
//     return () => window.removeEventListener("scroll", scroll);
//   }, []);

//   return (
//     <header className="fixed w-full top-0 z-50 px-4 pt-4">
//       <motion.div
//         initial={{ y: -80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
//           scrolled
//             ? "bg-[#F8FAFC]/70 dark:bg-[#0B1120]/70 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgba(124,58,237,0.12)]"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="h-16 px-6 flex items-center justify-between">

//           {/* Logo */}
//          <a href="#home" className="group">
//   <div className="leading-none">
//     <h1 className="text-xl md:text-2xl font-bold tracking-tight">
//       {/* <span className="text-slate-900 dark:text-white">Ayyappa Bochula </span> */}
//       <span className="bg-gradient-to-r from-violet-600 to-cyan-400 bg-clip-text text-transparent">
//         Ayyappa Bochula
//       </span>
//     </h1>

//     <p className="text-[11px] md:text-xs text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase mt-1">
//       Full Stack Developer
//     </p>
//   </div>
// </a>

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex items-center gap-8">
//             {links.map((item) => (
//               <li key={item}>
//                 <a
//                   href={`#${item.toLowerCase()}`}
//                   onClick={() => setActive(item)}
//                   className="relative text-[15px] font-medium text-slate-700 dark:text-slate-200 hover:text-violet-600 transition-colors"
//                 >
//                   {item}

//                   {active === item && (
//                     <motion.span
//                       layoutId="underline"
//                       className="absolute left-0 -bottom-1 h-[2px] w-full rounded bg-gradient-to-r from-violet-500 to-cyan-400"
//                     />
//                   )}
//                 </a>
//               </li>
//             ))}
//           </ul>

//           {/* Right */}
//           <div className="flex items-center gap-3">

//             {/* GitHub */}
//             <motion.a
//               whileHover={{ scale: 1.08, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//               href="https://github.com/ayyappabochula"
//               target="_blank"
//               rel="noreferrer"
//               className="hidden sm:flex items-center gap-2 px-4 h-11 rounded-full glass hover:border-violet-400 transition"
//             >
//               <FaGithub className="text-lg" />
//               <span className="text-sm font-medium">GitHub</span>
//             </motion.a>

//             <ThemeToggle />

//             {/* Mobile */}
//             <button
//               onClick={() => setOpen(!open)}
//               className="md:hidden w-11 h-11 rounded-full glass flex items-center justify-center"
//             >
//               {open ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             className="md:hidden border-t border-white/10 px-6 py-4"
//           >
//             {links.map((item) => (
//               <a
//                 key={item}
//                 href={`#${item.toLowerCase()}`}
//                 onClick={() => {
//                   setActive(item);
//                   setOpen(false);
//                 }}
//                 className="block py-3 text-lg font-medium hover:text-violet-500"
//               >
//                 {item}
//               </a>
//             ))}

//             <a
//               href="https://github.com/ayyappabochula"
//               target="_blank"
//               rel="noreferrer"
//               className="mt-3 flex items-center gap-2 text-lg font-medium"
//             >
//               <FaGithub />
//               GitHub
//             </a>
//           </motion.div>
//         )}
//       </motion.div>
//     </header>
//   );
// }

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 140;

      links.forEach((item) => {
        const section = document.getElementById(item.toLowerCase());

        if (!section) return;

        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < bottom) {
          setActive(item);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (item) => {
    setActive(item);
    setOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 px-4 pt-4">
      <motion.div
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#F8FAFC]/80 dark:bg-[#0B1120]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="h-16 px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={() => handleClick("Home")}>
            <div className="leading-none">
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-violet-600 to-cyan-400 bg-clip-text text-transparent">
                Ayyappa Bochula
              </h1>

              <p className="text-[11px] tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400 mt-1">
                Full Stack Developer
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => handleClick(item)}
                  className={`relative text-[15px] font-medium transition-colors ${
                    active === item
                      ? "text-violet-600 dark:text-violet-400"
                      : "text-slate-700 dark:text-slate-200 hover:text-violet-600"
                  }`}
                >
                  {item}

                  {active === item && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute left-0 -bottom-1 h-[2.5px] w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right */}
          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/ayyappabochula"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 h-11 rounded-full bg-white border border-slate-200 shadow-sm dark:bg-white/10 dark:border-white/10 hover:border-violet-400 transition"
            >
              <FaGithub />
              <span className="text-sm font-medium">GitHub</span>
            </motion.a>

            <ThemeToggle />

            {/* Mobile Button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm dark:bg-white/10 dark:border-white/10 flex items-center justify-center"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="md:hidden border-t border-slate-200 dark:border-white/10 px-6 py-4"
          >
            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => handleClick(item)}
                className={`block py-3 text-lg font-medium ${
                  active === item
                    ? "text-violet-600"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                {item}
              </a>
            ))}

            <a
              href="https://github.com/ayyappabochula"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center gap-2 text-lg font-medium"
            >
              <FaGithub />
              GitHub
            </a>
          </motion.div>
        )}
      </motion.div>
    </header>
  );
}
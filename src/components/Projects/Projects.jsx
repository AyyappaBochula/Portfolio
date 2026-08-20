
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

import picklebowl from "../../assets/images/picklebowl.png";
import portfolio from "../../assets/images/portfolio.png";
import pricecompare from "../../assets/images/pricecompare.png";
import fashioncart from "../../assets/images/fashioncart.png";
import bank from "../../assets/images/bank.png";

const projects = [
  {
    title: "PickleBowl",
    image: picklebowl,
    featured: true,
    description:
      "A complete full-stack pickle e-commerce platform featuring JWT authentication, shopping cart, product variants, checkout, order management and a responsive user experience built with React, Django REST Framework and PostgreSQL.",
    tech: ["React", "Django", "DRF", "PostgreSQL", "JWT"],
    github: "https://github.com/AyyappaBochula/PickleBowl-Main.git",
  },
  {
    title: "Portfolio Website",
    image: portfolio,
    description:
      "A modern developer portfolio designed with React, Vite, Tailwind CSS and Framer Motion featuring glassmorphism, smooth animations, dark/light mode and responsive layouts.",
    tech: ["React", "Vite", "Tailwind"],
    github: "https://github.com/AyyappaBochula/Portfolio.git",
  },
  {
    title: "Product Price Comparison",
    image: pricecompare,
    description:
      "An intelligent price comparison system that extracts products using Selenium, BeautifulSoup and Tesseract OCR to compare real-time prices across multiple platforms.",
    tech: ["Python", "Flask", "OCR"],
    github: "https://github.com/AyyappaBochula/ProductPriceComparision.git",
  },
  {
    title: "Fashion Cart",
    image: fashioncart,
    description:
      "A responsive fashion shopping website with product catalog, category filtering, shopping cart and attractive frontend interface using HTML, CSS and JavaScript and Django.",
    tech: ["HTML", "CSS", "JavaScript","Django"],
    github: "https://github.com/AyyappaBochula/Ecom.git",
  },
  {
    title: "Bank Management System",
    image: bank,
    description:
      "A console-based banking application implementing account creation, deposits, withdrawals, balance enquiry and transaction management using Python OOP concepts.",
    tech: ["Python", "OOP", "Console"],
    github: "https://github.com/AyyappaBochula/Console_Bank_Application.git",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 py-20 relative">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex px-4 py-2 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 text-sm font-semibold">
            FEATURED WORK
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
            Projects I've
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {" "}Built
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-400 leading-8">
            A collection of real-world and academic projects showcasing my
            expertise in Full Stack Development, Automation and Software Engineering.
          </p>
        </motion.div>

        {/* Featured PickleBowl */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <ProjectCard {...projects[0]} featured />
        </motion.div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.slice(1).map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
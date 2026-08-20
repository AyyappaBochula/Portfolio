import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-20 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950">
      {/* Gradient Glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14">

        {/* Main Footer */}
        <div className="grid md:grid-cols-3 gap-10 items-center">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">
              Ayyappa{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                Bochula
              </span>
            </h2>

            <p className="mt-3 text-slate-600 dark:text-slate-400 leading-7 max-w-sm">
              Full Stack Developer passionate about building modern,
              responsive and scalable web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:text-center">
            <h3 className="font-semibold text-lg mb-4">
              Quick Links
            </h3>

            <div className="flex flex-wrap md:justify-center gap-x-6 gap-y-3 text-sm">
              <a
                href="#home"
                className="text-slate-600 dark:text-slate-400 hover:text-violet-600 transition"
              >
                Home
              </a>

              <a
                href="#about"
                className="text-slate-600 dark:text-slate-400 hover:text-violet-600 transition"
              >
                About
              </a>

              <a
                href="#skills"
                className="text-slate-600 dark:text-slate-400 hover:text-violet-600 transition"
              >
                Skills
              </a>

              <a
                href="#projects"
                className="text-slate-600 dark:text-slate-400 hover:text-violet-600 transition"
              >
                Projects
              </a>

              <a
                href="#contact"
                className="text-slate-600 dark:text-slate-400 hover:text-violet-600 transition"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="md:text-right">
            <h3 className="font-semibold text-lg mb-4">
              Connect With Me
            </h3>

            <div className="flex md:justify-end gap-3">

              <a
                href="https://github.com/ayyappabochula"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/ayyappa-bochula-3a764a317/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com/ayyappa_bochula"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all duration-300"
              >
                <FaInstagram />
              </a>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-200 dark:border-white/10" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-left">
            © {new Date().getFullYear()} Ayyappa Bochula. All rights reserved.
          </p>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Built with{" "}
            <span className="font-semibold text-violet-600">
              React
            </span>{" "}
            &{" "}
            <span className="font-semibold text-cyan-500">
              Tailwind CSS
            </span>
          </p>

          {/* Back To Top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
          >
            <FaArrowUp />
          </button>

        </div>
      </div>
    </footer>
  );
}
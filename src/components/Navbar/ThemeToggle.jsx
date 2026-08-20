import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggle = () => {
    document.documentElement.classList.toggle("dark");

    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setDark(isDark);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ rotate: 20 }}
      onClick={toggle}
      className="w-11 h-11 rounded-full glass flex items-center justify-center shadow-lg"
    >
      {dark ? (
        <Sun size={18} className="text-yellow-300" />
      ) : (
        <Moon size={18} className="text-slate-700" />
      )}
    </motion.button>
  );
}
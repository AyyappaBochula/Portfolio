import { motion } from "framer-motion";

export default function SkillCard({
  icon,
  title,
  level,
  color,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.03 }}
      className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-lg
                 dark:bg-white/5 dark:border-white/10"
    >
      <div
        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color}
        flex items-center justify-center text-white text-2xl shadow-lg
        group-hover:rotate-6 transition duration-300`}
      >
        {icon}
      </div>

      <h3 className="mt-4 text-lg font-bold">{title}</h3>

      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
        {level}
      </p>

      <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: level }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </motion.div>
  );
}
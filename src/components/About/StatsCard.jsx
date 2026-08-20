import { motion } from "framer-motion";

export default function StatsCard({ value, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="glass rounded-3xl p-5 text-center shadow-lg"
    >
      <h3 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
        {value}
      </h3>

      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
        {label}
      </p>
    </motion.div>
  );
}
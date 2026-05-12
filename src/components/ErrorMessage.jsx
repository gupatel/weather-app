import { motion } from "framer-motion";

export default function ErrorMessage({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-8 bg-red-500/20 border border-red-400/40 text-white rounded-2xl px-6 py-4 text-center max-w-md mx-auto"
    >
      <div className="text-3xl mb-2">😕</div>
      <p className="font-semibold">{message}</p>
    </motion.div>
  );
}
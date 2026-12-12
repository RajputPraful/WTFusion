"use client";
import { motion } from "framer-motion";

/** Page transition. Starts partly visible so content never depends on JavaScript. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>{children}</motion.div>;
}

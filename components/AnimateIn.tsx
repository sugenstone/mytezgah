"use client";

import { motion } from "framer-motion";

interface AnimateInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  scale?: boolean;
}

export default function AnimateIn({ children, delay = 0, className, scale = false }: AnimateInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: scale ? 0 : 24, scale: scale ? 0.97 : 1 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

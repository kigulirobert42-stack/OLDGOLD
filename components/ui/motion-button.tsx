"use client";

import type React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export function MotionButton({ className, children, ...props }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, boxShadow: "0 0 16px rgba(184,134,11,0.6)" }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "rounded-xl border border-gold-700 bg-gold px-4 py-2 font-semibold text-black transition-all",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

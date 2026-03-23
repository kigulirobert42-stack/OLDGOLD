"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MotionButton } from "@/components/ui/motion-button";

export function Hero() {
  return (
    <section className="mx-auto mt-8 max-w-7xl px-4">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-gold-700/40 bg-gradient-to-br from-zinc-950 to-black p-8 md:p-12"
      >
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl text-3xl font-black leading-tight text-gold-300 md:text-5xl"
        >
          Buy and sell quality second-hand items with premium confidence.
        </motion.h1>
        <p className="mt-4 max-w-2xl text-gold-400">
          OldGold delivers a modern marketplace experience with secure seller listings, smooth
          checkout, and order tracking.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/post">
            <MotionButton>Start Selling</MotionButton>
          </Link>
          <Link href="/auth">
            <MotionButton className="bg-black text-gold-300">Create Account</MotionButton>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

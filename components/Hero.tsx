"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "4", label: "Countries in Panel" },
  { value: "2015-2023", label: "Study Period" },
  { value: "DiD + TWFE", label: "Identification Method" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-screen snap-start items-center border-b border-white/[0.08] px-5 pt-24 pb-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-5 text-sm font-medium uppercase tracking-[0.24em] text-[#378ADD]"
        >
          Difference-in-Differences Research Presentation
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="max-w-5xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl"
        >
          One Shock.
          <br />
          Four Economies.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-8 flex flex-col gap-2 text-lg text-[#888780] sm:text-xl"
        >
          <p>
            Did the 2022 sanctions shock reduce GDP in remittance-dependent
            Central Asia?
          </p>
          <p className="text-white">Mukhammedjan Ikimetov</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-12 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-black p-6">
              <div className="text-3xl font-semibold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-[#888780]">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#method"
            className="inline-flex h-12 items-center justify-center bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-[#dcdcdc]"
          >
            View Methodology
          </a>
          <a
            href="#results"
            className="inline-flex h-12 items-center justify-center border border-white/[0.12] px-5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.04]"
          >
            View Results
          </a>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const methods = [
  "RCT",
  "Regression",
  "IV - Instrumental Variables",
  "DiD - Difference-in-Differences",
  "RDD",
];

export default function SlideOne() {
  return (
    <motion.section
      id="method"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          The Glorious Five
        </p>
        <div className="mt-4 max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Course Method Used
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            This paper applies one of the five core causal inference methods.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-5">
          {methods.map((method) => {
            const active = method.startsWith("DiD");
            return (
              <motion.div
                key={method}
                whileHover={{ y: -4 }}
                className={`min-h-40 bg-black p-5 transition-colors ${
                  active ? "bg-[#378ADD]/10" : ""
                }`}
              >
                <div
                  className={`text-sm font-medium ${
                    active ? "text-[#378ADD]" : "text-[#888780]"
                  }`}
                >
                  {active ? "Selected Method" : "Inactive Method"}
                </div>
                <div
                  className={`mt-8 text-2xl font-semibold tracking-tight ${
                    active ? "text-white" : "text-[#888780]"
                  }`}
                >
                  {method}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 max-w-4xl border-l-2 border-[#378ADD] pl-5 text-lg leading-8 text-white">
          We apply DiD because Russia&apos;s 2022 sanctions shock created a
          natural experiment - exogenous variation in treatment that was not
          caused by Central Asian countries themselves.
        </p>
      </div>
    </motion.section>
  );
}

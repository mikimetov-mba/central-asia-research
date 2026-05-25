"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Cell,
  ErrorBar,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const eventData = [
  { k: -6, year: 2016, coef: -0.02, se: 0.04, error: 0.0784 },
  { k: -5, year: 2017, coef: 0.01, se: 0.03, error: 0.0588 },
  { k: -4, year: 2018, coef: -0.01, se: 0.03, error: 0.0588 },
  { k: -3, year: 2019, coef: 0, se: 0.02, error: 0.0392 },
  { k: -2, year: 2020, coef: -0.03, se: 0.02, error: 0.0392 },
  { k: -1, year: 2021, coef: 0, se: 0, error: 0 },
  { k: 0, year: 2022, coef: 0.06, se: 0.04, error: 0.0784 },
  { k: 1, year: 2023, coef: 0.07, se: 0.05, error: 0.098 },
];

const tooltipStyle = {
  background: "#111111",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 0,
  color: "#ffffff",
};

export default function SlideFour() {
  const chartsReady = useChartsReady();

  return (
    <motion.section
      id="event-study"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          Event Study (Dynamic DiD)
        </p>
        <div className="mt-4 max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Event Study: Dynamic Treatment Effects
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            Event study estimates separate effects for each period relative to
            treatment.
          </p>
        </div>

        <div className="mt-10 border border-white/[0.08] bg-[#111111] p-5">
          <pre className="formula text-sm leading-7 text-white sm:text-base">
{`Y_ct = β_c + γ_t + Σ δ_k (Treated_c × 1[t = 2022+k]) + ε_ct
       k ≠ −1
Reference period: k = −1 (year 2021)`}
          </pre>
        </div>

        <div className="mt-8 border border-white/[0.08] bg-[#111111] p-5">
          <h3 className="text-xl font-semibold text-white">
            Event study coefficients
          </h3>
          <div className="mt-6 h-[420px]">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ left: 0, right: 18, top: 20 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                  <XAxis
                    type="number"
                    dataKey="k"
                    name="Relative year"
                    domain={[-6.5, 1.5]}
                    ticks={[-6, -5, -4, -3, -2, -1, 0, 1]}
                    stroke="#ffffff"
                    tick={{ fill: "#ffffff" }}
                    tickFormatter={(value) => {
                      const item = eventData.find((point) => point.k === value);
                      return item ? `${item.year}` : `${value}`;
                    }}
                  />
                  <YAxis
                    type="number"
                    dataKey="coef"
                    name="Coefficient"
                    domain={[-0.14, 0.18]}
                    stroke="#ffffff"
                    tick={{ fill: "#ffffff" }}
                  />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "#888780" }} />
                  <ReferenceLine y={0} stroke="#ffffff" strokeDasharray="5 5" />
                  <ReferenceLine x={-0.5} stroke="#D85A30" strokeDasharray="6 6" />
                  <Scatter data={eventData} name="δ_k" fill="#378ADD">
                    <ErrorBar
                      dataKey="error"
                      width={0}
                      strokeWidth={2}
                      stroke="#888780"
                      direction="y"
                    />
                    {eventData.map((point) => (
                      <Cell
                        key={point.k}
                        fill={point.k < 0 ? "#888780" : "#378ADD"}
                      />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="border border-white/[0.08] bg-black p-5 text-[#d0d0d0]">
            Pre-shock coefficients near zero {"->"} parallel trends holds ✓
          </div>
          <div className="border border-[#378ADD]/40 bg-[#378ADD]/10 p-5 text-white">
            Post-shock: positive but not significant
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function useChartsReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return ready;
}

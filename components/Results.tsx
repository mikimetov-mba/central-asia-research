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

const modelData = [
  { x: 1, model: "Pooled OLS", coef: 0.025, p: 0.738, error: 0.145, color: "#888780" },
  { x: 2, model: "TWFE main", coef: 0.025, p: 0.738, error: 0.145, color: "#378ADD" },
  { x: 3, model: "TWFE + controls", coef: 0.024, p: 0.742, error: 0.143, color: "#378ADD" },
];

const tooltipStyle = {
  background: "#111111",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 0,
  color: "#ffffff",
};

export default function Results() {
  const chartsReady = useChartsReady();

  return (
    <motion.section
      id="results"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          Main empirical results - TWFE DiD
        </p>
        <div className="mt-4 max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Main Results
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            TWFE Difference-in-Differences - Outcome: log(GDP per capita).
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.62fr_0.38fr]">
          <div className="border border-white/[0.08] bg-[#111111] p-5">
            <h3 className="text-xl font-semibold text-white">
              Coefficient plot with 95% confidence intervals
            </h3>
            <div className="mt-6 h-[380px]">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ left: 0, right: 20, top: 18 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                    <XAxis
                      type="number"
                      dataKey="x"
                      domain={[0.5, 3.5]}
                      ticks={[1, 2, 3]}
                      tickFormatter={(value) =>
                        modelData.find((item) => item.x === value)?.model ?? ""
                      }
                      stroke="#ffffff"
                      tick={{ fill: "#ffffff", fontSize: 12 }}
                    />
                    <YAxis
                      type="number"
                      dataKey="coef"
                      domain={[-0.18, 0.18]}
                      stroke="#ffffff"
                      tick={{ fill: "#ffffff" }}
                    />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "#888780" }} />
                    <ReferenceLine y={0} stroke="#ffffff" strokeDasharray="5 5" />
                    <Scatter data={modelData} name="DiD estimate" fill="#378ADD">
                      <ErrorBar
                        dataKey="error"
                        direction="y"
                        width={0}
                        stroke="#888780"
                        strokeWidth={2}
                      />
                      {modelData.map((item) => (
                        <Cell key={item.model} fill={item.color} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              ) : null}
            </div>
          </div>

          <div className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08]">
            <div className="bg-black p-6">
              <div className="text-4xl font-semibold tracking-tight text-white">
                δ = +0.025
              </div>
              <p className="mt-2 text-[#888780]">DiD estimate (TWFE)</p>
              <p className="mt-3 text-sm text-[#888780]">
                not significant, p = 0.738
              </p>
            </div>
            <div className="bg-black p-6">
              <div className="text-2xl font-semibold text-white">
                ✓ Null result
              </div>
              <p className="mt-2 text-[#888780]">
                Russia shock did NOT significantly reduce GDP.
              </p>
            </div>
            <div className="bg-black p-6">
              <div className="text-2xl font-semibold text-white">
                Interpretation
              </div>
              <p className="mt-2 text-[#888780]">
                Remittances temporarily INCREASED in 2022 (+35%), partially
                offsetting the shock.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border border-[#378ADD]/40 bg-[#378ADD]/10 p-6 text-lg leading-8 text-white">
          Why a null result is interesting: Remittances from Russia actually
          SPIKED in 2022 (+35% for Tajikistan) as migrants sent savings home
          before the ruble collapsed. This suggests Central Asian economies
          were resilient - remittances acted as an automatic stabilizer,
          buffering the GDP impact of the Russia sanctions shock.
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

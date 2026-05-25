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

const placeboData = [
  { x: 1, label: "Placebo 2017", coef: -0.119, se: 0.142, p: 0.416, error: 0.278, color: "#888780" },
  { x: 2, label: "Placebo 2018", coef: -0.098, se: 0.118, p: 0.416, error: 0.231, color: "#888780" },
  { x: 3, label: "Placebo 2019", coef: -0.039, se: 0.074, p: 0.608, error: 0.145, color: "#888780" },
  { x: 4, label: "Placebo 2020", coef: -0.037, se: 0.041, p: 0.376, error: 0.08, color: "#888780" },
  { x: 5, label: "REAL 2022", coef: 0.025, se: 0.074, p: 0.738, error: 0.145, color: "#378ADD" },
];

const checks = [
  ["Parallel trends (visual)", "Pre-trends flat", "✓ Supported"],
  ["Placebo 2017", "p = 0.416", "✓ n.s. as expected"],
  ["Placebo 2018", "p = 0.416", "✓ n.s. as expected"],
  ["Placebo 2019", "p = 0.608", "✓ n.s. as expected"],
  ["Placebo 2020", "p = 0.376", "✓ n.s. as expected"],
  ["Event study pre-trends", "All k<0 near zero", "✓ Parallel trends holds"],
  ["Main TWFE result", "p = 0.738", "~ Null result"],
];

const tooltipStyle = {
  background: "#111111",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 0,
  color: "#ffffff",
};

export default function Robustness() {
  const chartsReady = useChartsReady();

  return (
    <motion.section
      id="robustness"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          placebo validation
        </p>
        <div className="mt-4 max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Robustness Checks
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            Placebo tests validate the DiD identification.
          </p>
        </div>

        <div className="mt-14 border border-white/[0.08] bg-[#111111] p-5">
          <h3 className="text-xl font-semibold text-white">
            Placebo tests versus real 2022 shock
          </h3>
          <div className="mt-6 h-[380px]">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ left: 0, right: 20, top: 18 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    domain={[0.5, 5.5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tickFormatter={(value) =>
                      placeboData.find((item) => item.x === value)?.label ?? ""
                    }
                    stroke="#ffffff"
                    tick={{ fill: "#ffffff", fontSize: 12 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="coef"
                    domain={[-0.45, 0.25]}
                    stroke="#ffffff"
                    tick={{ fill: "#ffffff" }}
                  />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "#888780" }} />
                  <ReferenceLine y={0} stroke="#ffffff" strokeDasharray="5 5" />
                  <Scatter data={placeboData} name="Estimate" fill="#378ADD">
                    <ErrorBar
                      dataKey="error"
                      direction="y"
                      width={0}
                      stroke="#888780"
                      strokeWidth={2}
                    />
                    {placeboData.map((item) => (
                      <Cell key={item.label} fill={item.color} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>

        <div className="mt-8 border border-[#1D9E75]/40 bg-[#1D9E75]/10 p-5 text-[#d7fff0]">
          ✓ All placebo tests are not significant - exactly as expected if DiD
          is valid. The treated and control groups were not diverging before
          2022.
        </div>

        <div className="mt-8 overflow-x-auto border border-white/[0.08] bg-[#111111]">
          <table className="min-w-[720px] w-full border-collapse text-left text-sm">
            <thead className="text-[#888780]">
              <tr>
                <th className="border-b border-white/[0.08] p-4">Test</th>
                <th className="border-b border-white/[0.08] p-4">Result</th>
                <th className="border-b border-white/[0.08] p-4">Verdict</th>
              </tr>
            </thead>
            <tbody className="text-white">
              {checks.map(([test, result, verdict]) => (
                <tr key={test}>
                  <td className="border-b border-white/[0.08] p-4">{test}</td>
                  <td className="border-b border-white/[0.08] p-4 text-[#888780]">
                    {result}
                  </td>
                  <td className="border-b border-white/[0.08] p-4">
                    {verdict}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

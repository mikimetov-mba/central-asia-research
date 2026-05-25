"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const gdpData = [
  { year: 2015, UZB: 2132, TJK: 825, KGZ: 1103, KAZ: 10508 },
  { year: 2016, UZB: 2097, TJK: 795, KGZ: 1073, KAZ: 7714 },
  { year: 2017, UZB: 1513, TJK: 803, KGZ: 1178, KAZ: 8841 },
  { year: 2018, UZB: 1532, TJK: 854, KGZ: 1296, KAZ: 9331 },
  { year: 2019, UZB: 1724, TJK: 870, KGZ: 1309, KAZ: 9813 },
  { year: 2020, UZB: 1697, TJK: 835, KGZ: 1173, KAZ: 8993 },
  { year: 2021, UZB: 1983, TJK: 912, KGZ: 1329, KAZ: 9794 },
  { year: 2022, UZB: 2255, TJK: 954, KGZ: 1490, KAZ: 10183 },
  { year: 2023, UZB: 2562, TJK: 1016, KGZ: 1661, KAZ: 11069 },
];

const dependenceData = [
  { country: "Tajikistan", share: 80, color: "#E24B4A" },
  { country: "Kyrgyzstan", share: 65, color: "#EF9F27" },
  { country: "Uzbekistan", share: 60, color: "#EF9F27" },
  { country: "Kazakhstan", share: 10, color: "#1D9E75" },
];

const sources = [
  {
    title: "World Bank WDI API",
    body: "GDP per capita, remittances, poverty, population",
  },
  {
    title: "World Bank API",
    body: "Russia GDP growth rate as the shock variable",
  },
  {
    title: "KNOMAD 2021",
    body: "Bilateral remittance shares from Russia",
  },
];

const tooltipStyle = {
  background: "#111111",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 0,
  color: "#ffffff",
};

export default function DataSection() {
  const chartsReady = useChartsReady();

  return (
    <motion.section
      id="data"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          Data section - empirical panel
        </p>
        <div className="mt-4 max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Data
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            World Bank API - 4 countries x 9 years = 36 observations.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.38fr_0.62fr]">
          <div className="space-y-px overflow-hidden border border-white/[0.08] bg-white/[0.08]">
            {sources.map((source) => (
              <div key={source.title} className="bg-black p-6">
                <h3 className="text-lg font-semibold text-white">
                  {source.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#888780]">
                  {source.body}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-white/[0.08] bg-[#111111] p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <h3 className="text-xl font-semibold text-white">
                GDP per capita, 2015-2023
              </h3>
              <p className="text-sm text-[#888780]">
                Dashed green line = Kazakhstan control
              </p>
            </div>
            <div className="mt-6 h-[360px]">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={gdpData} margin={{ left: 0, right: 18 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="year" stroke="#ffffff" tick={{ fill: "#ffffff" }} />
                    <YAxis stroke="#ffffff" tick={{ fill: "#ffffff" }} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <ReferenceLine x={2022} stroke="#D85A30" strokeDasharray="6 6" />
                    <Line type="monotone" dataKey="UZB" stroke="#378ADD" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="TJK" stroke="#E24B4A" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="KGZ" stroke="#EF9F27" strokeWidth={3} dot={false} />
                    <Line
                      type="monotone"
                      dataKey="KAZ"
                      stroke="#1D9E75"
                      strokeDasharray="8 8"
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : null}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#888780]">
              <span className="text-[#378ADD]">Uzbekistan</span>
              <span className="text-[#E24B4A]">Tajikistan</span>
              <span className="text-[#EF9F27]">Kyrgyzstan</span>
              <span className="text-[#1D9E75]">Kazakhstan</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border border-white/[0.08] bg-[#111111] p-5">
          <h3 className="text-xl font-semibold text-white">
            Russia Remittance Dependence
          </h3>
          <div className="mt-6 h-[280px]">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dependenceData} margin={{ left: 0, right: 18 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                  <XAxis dataKey="country" stroke="#ffffff" tick={{ fill: "#ffffff" }} />
                  <YAxis stroke="#ffffff" tick={{ fill: "#ffffff" }} unit="%" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => `${value}%`} />
                  <Bar dataKey="share" radius={0}>
                    {dependenceData.map((entry) => (
                      <Cell key={entry.country} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : null}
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

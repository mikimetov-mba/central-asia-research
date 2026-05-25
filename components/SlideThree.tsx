"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const steps = [
  "Russia invaded Ukraine, February 2022",
  "Western sanctions -> Russia GDP fell -1.4% in 2022",
  "Uzbekistan, Tajikistan, Kyrgyzstan depend on Russia for 60-80% of remittances",
  "-> Exogenous shock to treated countries. Kazakhstan (10% Russia-dependent) = control.",
];

const parallelData = [
  { year: 2015, treated: -0.15, control: -0.12 },
  { year: 2016, treated: -0.12, control: -0.1 },
  { year: 2017, treated: -0.08, control: -0.06 },
  { year: 2018, treated: -0.04, control: -0.03 },
  { year: 2019, treated: -0.02, control: -0.01 },
  { year: 2020, treated: -0.09, control: -0.09 },
  { year: 2021, treated: 0, control: 0 },
  { year: 2022, treated: 0.08, control: 0.04 },
  { year: 2023, treated: 0.15, control: 0.12 },
];

const tooltipStyle = {
  background: "#111111",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 0,
  color: "#ffffff",
};

export default function SlideThree() {
  return (
    <motion.section
      id="strategy"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          Natural Experiment + DiD Setup
        </p>
        <div className="mt-4 max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Identification Strategy
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            Quasi-experiments and natural experiments.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h3 className="text-xl font-semibold text-white">
              The Natural Experiment
            </h3>
            <div className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <div key={step}>
                  <div className="border border-white/[0.08] bg-[#111111] p-5 text-sm leading-6 text-white">
                    <span className="mr-3 text-[#378ADD]">
                      Step {index + 1}
                    </span>
                    {step}
                  </div>
                  {index < steps.length - 1 ? (
                    <div className="flex h-8 items-center justify-center text-[#888780]">
                      ↓
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">The DiD Design</h3>
            <div className="mt-6 overflow-x-auto border border-white/[0.08] bg-[#111111]">
              <table className="min-w-[680px] w-full border-collapse text-left text-sm">
                <thead className="text-[#888780]">
                  <tr>
                    <th className="border-b border-white/[0.08] p-4"></th>
                    <th className="border-b border-white/[0.08] p-4">
                      PRE (2015-2021)
                    </th>
                    <th className="border-b border-white/[0.08] p-4">
                      POST (2022-2023)
                    </th>
                    <th className="border-b border-white/[0.08] p-4">
                      DIFFERENCE
                    </th>
                  </tr>
                </thead>
                <tbody className="text-white">
                  <tr>
                    <td className="border-b border-white/[0.08] p-4">
                      TREATED
                      <div className="text-xs text-[#888780]">
                        (UZB, TJK, KGZ)
                      </div>
                    </td>
                    <td className="border-b border-white/[0.08] p-4">
                      Y_T,0
                    </td>
                    <td className="border-b border-white/[0.08] p-4">
                      Y_T,1
                    </td>
                    <td className="border-b border-white/[0.08] p-4">ΔT</td>
                  </tr>
                  <tr>
                    <td className="border-b border-white/[0.08] p-4">
                      CONTROL
                      <div className="text-xs text-[#888780]">(KAZ)</div>
                    </td>
                    <td className="border-b border-white/[0.08] p-4">
                      Y_C,0
                    </td>
                    <td className="border-b border-white/[0.08] p-4">
                      Y_C,1
                    </td>
                    <td className="border-b border-white/[0.08] p-4">ΔC</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-[#378ADD]" colSpan={3}>
                      DiD estimate =
                    </td>
                    <td className="p-4 font-semibold text-[#378ADD]">
                      ΔT - ΔC = δ
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 border border-white/[0.08] bg-black p-5">
              <pre className="formula text-base text-white">
                Y_ct = α_c + λ_t + δ(Treated_c × Post_t) + ε_ct
              </pre>
              <div className="mt-5 grid gap-3 text-sm text-[#888780] sm:grid-cols-3">
                <p>
                  <span className="text-white">α_c</span> = country fixed
                  effects (removes time-invariant differences)
                </p>
                <p>
                  <span className="text-white">λ_t</span> = year fixed effects
                  (removes common time trends)
                </p>
                <p>
                  <span className="text-white">δ</span> = our causal estimate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function ParallelTrends() {
  const chartsReady = useChartsReady();

  return (
    <motion.section
      id="parallel-trends"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="min-h-screen snap-start scroll-mt-16 border-b border-white/[0.08] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#378ADD]">
          Parallel Trends Assumption
        </p>
        <div className="mt-4 max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Key Assumption: Parallel Trends
          </h2>
          <p className="mt-4 text-lg text-[#888780]">
            DiD requires that in the absence of treatment, treated and control
            groups would follow the same trend.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="border border-white/[0.08] bg-[#111111] p-6">
            <h3 className="text-xl font-semibold text-white">
              Panel A - What parallel trends means
            </h3>
            <svg
              viewBox="0 0 640 320"
              className="mt-8 h-[320px] w-full"
              role="img"
              aria-label="Illustration of parallel pre-treatment trends diverging after treatment"
            >
              <line x1="58" y1="270" x2="610" y2="270" stroke="#888780" />
              <line x1="58" y1="30" x2="58" y2="270" stroke="#888780" />
              <line
                x1="360"
                y1="30"
                x2="360"
                y2="270"
                stroke="#D85A30"
                strokeDasharray="8 8"
              />
              <path
                d="M70 220 L160 190 L250 160 L350 130"
                fill="none"
                stroke="#E24B4A"
                strokeWidth="4"
              />
              <path
                d="M70 250 L160 220 L250 190 L350 160"
                fill="none"
                stroke="#1D9E75"
                strokeDasharray="10 8"
                strokeWidth="4"
              />
              <path
                d="M350 130 L450 105 L590 78"
                fill="none"
                stroke="#E24B4A"
                strokeWidth="4"
              />
              <path
                d="M350 160 L450 135 L590 115"
                fill="none"
                stroke="#1D9E75"
                strokeDasharray="10 8"
                strokeWidth="4"
              />
              <line x1="590" y1="78" x2="590" y2="115" stroke="#378ADD" />
              <text x="388" y="50" fill="#D85A30" fontSize="16">
                Treatment
              </text>
              <text x="460" y="74" fill="#378ADD" fontSize="16">
                DiD = causal effect
              </text>
              <text x="74" y="306" fill="#888780" fontSize="15">
                Pre-treatment: parallel
              </text>
              <text x="396" y="306" fill="#888780" fontSize="15">
                Post-treatment: gap
              </text>
            </svg>
          </div>

          <div className="border border-white/[0.08] bg-[#111111] p-6">
            <h3 className="text-xl font-semibold text-white">
              Panel B - Our data: parallel trends check
            </h3>
            <div className="mt-8 h-[320px]">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={parallelData} margin={{ left: 0, right: 18 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="year" stroke="#ffffff" tick={{ fill: "#ffffff" }} />
                    <YAxis stroke="#ffffff" tick={{ fill: "#ffffff" }} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <ReferenceArea x1={2015} x2={2021} fill="#378ADD" fillOpacity={0.08} />
                    <ReferenceArea x1={2021} x2={2023} fill="#E24B4A" fillOpacity={0.08} />
                    <ReferenceLine x={2022} stroke="#D85A30" strokeDasharray="6 6" />
                    <Line
                      type="monotone"
                      dataKey="treated"
                      name="Treated average"
                      stroke="#E24B4A"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#E24B4A" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="control"
                      name="Control"
                      stroke="#1D9E75"
                      strokeDasharray="8 8"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#1D9E75" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : null}
            </div>
            <p className="mt-4 text-sm text-[#378ADD]">
              Pre-shock: lines run roughly parallel ✓
            </p>
          </div>
        </div>

        <div className="mt-8 border border-[#1D9E75]/40 bg-[#1D9E75]/10 p-5 text-[#d7fff0]">
          ✓ Pre-shock trends are approximately parallel - assumption supported.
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

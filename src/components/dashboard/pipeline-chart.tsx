"use client";

import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  weeklyLeadData,
  enrichmentBreakdown,
  sourceDistribution,
  pipelineRuns,
} from "@/lib/mock-data";

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900/95 px-4 py-3 shadow-xl backdrop-blur-sm">
      <p className="text-sm font-medium text-white/60 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-sm font-semibold" style={{ color: p.color }}>
          {p.dataKey}: {p.value}
        </p>
      ))}
    </div>
  );
}

export function PipelineCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Lead Volume Over Time */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-2"
      >
        <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-white/90">
                Lead Volume — Weekly Runs
              </CardTitle>
              <Badge
                variant="secondary"
                className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
              >
                Last 8 Weeks
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={weeklyLeadData}>
                <defs>
                  <linearGradient id="gradLinkedin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0077b5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0077b5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradUpwork" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14a800" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#14a800" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis
                  dataKey="week"
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
                  axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                />
                <YAxis
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
                  axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="linkedin"
                  stroke="#0077b5"
                  strokeWidth={2}
                  fill="url(#gradLinkedin)"
                />
                <Area
                  type="monotone"
                  dataKey="upwork"
                  stroke="#14a800"
                  strokeWidth={2}
                  fill="url(#gradUpwork)"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#0077b5]" />
                <span className="text-xs text-white/50">LinkedIn</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#14a800]" />
                <span className="text-xs text-white/50">Upwork</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Source Distribution + Enrichment */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-base font-semibold text-white/90">
              Source Mix
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={120}>
              <PieChart>
                <Pie
                  data={sourceDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sourceDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-4">
              {sourceDistribution.map((s) => (
                <div key={s.name} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="text-xs text-white/50">
                    {s.name} ({s.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-base font-semibold text-white/90">
              Enrichment Quality
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={enrichmentBreakdown} layout="vertical">
                <XAxis
                  type="number"
                  hide
                  domain={[0, 100]}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                  width={85}
                  axisLine={false}
                  tickLine={false}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={14}>
                  {enrichmentBreakdown.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Pipeline Runs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="lg:col-span-3"
      >
        <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-white/90">
                Recent Pipeline Runs
              </CardTitle>
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
              >
                All Healthy
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left py-2.5 px-3 text-white/40 font-medium">Date</th>
                    <th className="text-right py-2.5 px-3 text-white/40 font-medium">Found</th>
                    <th className="text-right py-2.5 px-3 text-white/40 font-medium">Enriched</th>
                    <th className="text-right py-2.5 px-3 text-white/40 font-medium">Duplicates</th>
                    <th className="text-right py-2.5 px-3 text-white/40 font-medium">Failed</th>
                    <th className="text-right py-2.5 px-3 text-white/40 font-medium">Duration</th>
                    <th className="text-right py-2.5 px-3 text-white/40 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pipelineRuns.map((run) => (
                    <tr
                      key={run.id}
                      className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-2.5 px-3 text-white/80 font-medium">{run.date}</td>
                      <td className="py-2.5 px-3 text-right text-cyan-400 font-semibold">
                        {run.leadsFound}
                      </td>
                      <td className="py-2.5 px-3 text-right text-emerald-400">
                        {run.leadsEnriched}
                      </td>
                      <td className="py-2.5 px-3 text-right text-amber-400">
                        {run.duplicatesSkipped}
                      </td>
                      <td className="py-2.5 px-3 text-right text-rose-400">
                        {run.failedEnrichments}
                      </td>
                      <td className="py-2.5 px-3 text-right text-white/50">{run.duration}</td>
                      <td className="py-2.5 px-3 text-right">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

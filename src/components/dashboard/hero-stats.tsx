"use client";

import { motion } from "framer-motion";
import {
  Users,
  Mail,
  Zap,
  Clock,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { AnimatedCounter } from "./animated-counter";

const stats = [
  {
    label: "Leads Found",
    value: 379,
    suffix: "",
    icon: Users,
    description: "Total leads discovered",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    label: "Emails Verified",
    value: 338,
    suffix: "",
    icon: Mail,
    description: "Valid, deliverable emails",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    label: "Enrichment Rate",
    value: 89.2,
    suffix: "%",
    decimals: 1,
    icon: ShieldCheck,
    description: "Successfully enriched",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    label: "Avg. Run Time",
    value: 8.9,
    suffix: "m",
    decimals: 1,
    icon: Clock,
    description: "Per weekly pipeline run",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    label: "Duplicates Caught",
    value: 86,
    suffix: "",
    icon: Zap,
    description: "Auto-deduplicated",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    label: "Hours Saved / Mo",
    value: 35,
    suffix: "+",
    icon: TrendingUp,
    description: "vs. manual prospecting",
    gradient: "from-teal-500 to-cyan-500",
  },
];

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-sm hover:border-white/[0.15] transition-all duration-300"
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300`}
          />
          <div className="relative">
            <div
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${stat.gradient} mb-3`}
            >
              <stat.icon className="w-4 h-4 text-white" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight">
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals ?? 0}
              />
            </div>
            <div className="text-sm font-medium text-white/70 mt-0.5">
              {stat.label}
            </div>
            <div className="text-xs text-white/40 mt-1">{stat.description}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

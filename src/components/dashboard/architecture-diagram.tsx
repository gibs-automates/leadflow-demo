"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Globe,
  Filter,
  Search,
  Database,
  Bell,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";

const steps = [
  {
    icon: Clock,
    label: "Scheduled Trigger",
    description: "Weekly/monthly cron",
    gradient: "from-violet-500 to-purple-600",
    delay: 0,
  },
  {
    icon: Globe,
    label: "Data Extraction",
    description: "LinkedIn + Upwork via Apify",
    gradient: "from-blue-500 to-cyan-500",
    delay: 0.15,
  },
  {
    icon: Filter,
    label: "ICP Filtering",
    description: "Match against Google Sheet rules",
    gradient: "from-cyan-500 to-teal-500",
    delay: 0.3,
  },
  {
    icon: Search,
    label: "Enrichment",
    description: "Apollo email + phone lookup",
    gradient: "from-teal-500 to-emerald-500",
    delay: 0.45,
  },
  {
    icon: Zap,
    label: "Deduplication",
    description: "Skip existing, merge updates",
    gradient: "from-emerald-500 to-green-500",
    delay: 0.6,
  },
  {
    icon: Database,
    label: "Storage",
    description: "Supabase DB + Google Sheets",
    gradient: "from-amber-500 to-orange-500",
    delay: 0.75,
  },
  {
    icon: Bell,
    label: "Notifications",
    description: "Slack / Email alerts",
    gradient: "from-rose-500 to-pink-500",
    delay: 0.9,
  },
];

export function ArchitectureDiagram() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h3 className="text-lg font-semibold text-white/90 mb-1">
          Pipeline Architecture
        </h3>
        <p className="text-sm text-white/40">
          End-to-end automated lead intelligence — from extraction to delivery
        </p>
      </motion.div>

      {/* Flow Diagram */}
      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-violet-500/30 via-emerald-500/30 to-rose-500/30 hidden lg:block" />

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: step.delay,
                duration: 0.5,
                type: "spring",
                stiffness: 100,
              }}
              className="relative group"
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon Circle */}
                <div
                  className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 z-10`}
                >
                  <step.icon className="w-6 h-6 text-white" />
                  {/* Glow */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-300`}
                  />
                </div>

                {/* Arrow (between steps) */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 hidden lg:block z-20">
                    <motion.div
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 0.4, x: 0 }}
                      transition={{ delay: step.delay + 0.2 }}
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-white/30" />
                    </motion.div>
                  </div>
                )}

                {/* Label */}
                <div className="mt-3 space-y-0.5">
                  <div className="text-xs font-semibold text-white/80">
                    {step.label}
                  </div>
                  <div className="text-[10px] text-white/35 leading-tight">
                    {step.description}
                  </div>
                </div>

                {/* Step Number */}
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center z-20">
                  <span className="text-[9px] font-bold text-white/50">
                    {i + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech Stack Pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="flex flex-wrap items-center justify-center gap-2 pt-2"
      >
        {[
          { name: "n8n", color: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
          { name: "Apify", color: "bg-green-500/10 text-green-400 border-green-500/20" },
          { name: "Apollo.io", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
          { name: "Google Sheets", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
          { name: "Supabase", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
          { name: "Slack", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
        ].map((tech) => (
          <span
            key={tech.name}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${tech.color}`}
          >
            <CheckCircle2 className="w-3 h-3" />
            {tech.name}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

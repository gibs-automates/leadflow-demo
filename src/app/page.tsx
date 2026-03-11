"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Target,
  Users,
  Calculator,
  GitBranch,
  Sparkles,
  Zap,
} from "lucide-react";
import { HeroStats } from "@/components/dashboard/hero-stats";
import { PipelineCharts } from "@/components/dashboard/pipeline-chart";
import { ICPConfig } from "@/components/dashboard/icp-config";
import { LeadTable } from "@/components/dashboard/lead-table";
import { CostCalculator } from "@/components/dashboard/cost-calculator";
import { ArchitectureDiagram } from "@/components/dashboard/architecture-diagram";

const tabs = [
  { id: "overview", label: "Pipeline Overview", icon: Activity },
  { id: "icp", label: "ICP Config", icon: Target },
  { id: "leads", label: "Lead Database", icon: Users },
  { id: "costs", label: "Cost Calculator", icon: Calculator },
  { id: "architecture", label: "Architecture", icon: GitBranch },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background bg-grid noise">
      {/* Top gradient accents */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-96 bg-emerald-500/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/[0.06]">
          <div className="max-w-[1400px] mx-auto px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20"
                >
                  <Zap className="w-5 h-5 text-white" />
                </motion.div>
                <div>
                  <motion.h1
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl font-bold text-white tracking-tight"
                  >
                    LeadFlow
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-xs text-white/40"
                  >
                    Automated Lead Pipeline Intelligence
                  </motion.p>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/[0.08] border border-emerald-500/20"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-emerald-400">
                  Pipeline Active
                </span>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Hero Banner */}
        <section className="border-b border-white/[0.06]">
          <div className="max-w-[1400px] mx-auto px-6 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs text-white/50">
                  Interactive Demo — Live Data Simulation
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
                Turn Manual Prospecting Into{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Automated Intelligence
                </span>
              </h2>
              <p className="text-white/40 max-w-2xl mx-auto text-sm leading-relaxed">
                Extract leads from LinkedIn and Upwork, filter against your ICP,
                enrich with verified contact data, deduplicate, and deliver —
                all on autopilot, every week.
              </p>
            </motion.div>
            <HeroStats />
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="sticky top-0 z-30 border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
          <div className="max-w-[1400px] mx-auto px-6">
            <nav className="flex items-center gap-1 overflow-x-auto py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "text-cyan-400"
                      : "text-white/40 hover:text-white/60 hover:bg-white/[0.03]"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-lg bg-cyan-500/[0.08] border border-cyan-500/20"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <main className="max-w-[1400px] mx-auto px-6 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "overview" && <PipelineCharts />}
              {activeTab === "icp" && <ICPConfig />}
              {activeTab === "leads" && <LeadTable />}
              {activeTab === "costs" && <CostCalculator />}
              {activeTab === "architecture" && <ArchitectureDiagram />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.06] mt-12">
          <div className="max-w-[1400px] mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400/50" />
                <span className="text-xs text-white/30">
                  LeadFlow — Built with n8n, Apify, Apollo.io
                </span>
              </div>
              <span className="text-xs text-white/20">
                Interactive Prototype
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

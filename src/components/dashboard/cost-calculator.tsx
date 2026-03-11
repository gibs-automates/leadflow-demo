"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Calculator,
  DollarSign,
  TrendingDown,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { costBreakdown } from "@/lib/mock-data";

export function CostCalculator() {
  const [leadsPerMonth, setLeadsPerMonth] = useState([200]);

  const totalMonthlyCost = costBreakdown.reduce(
    (sum, item) => sum + item.monthlyCost,
    0
  );
  const perLeadTotal = costBreakdown.reduce(
    (sum, item) => sum + item.perLeadCost,
    0
  );
  const variableCost = perLeadTotal * leadsPerMonth[0];
  const totalEstimated = totalMonthlyCost + variableCost;

  // Manual prospecting cost comparison
  const manualHoursPerLead = 0.25; // 15 min per lead manually
  const hourlyRate = 25; // VA/SDR hourly rate
  const manualCost = leadsPerMonth[0] * manualHoursPerLead * hourlyRate;
  const savings = manualCost - totalEstimated;
  const savingsPercent = ((savings / manualCost) * 100).toFixed(0);

  return (
    <div className="space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white/90">
            Cost Calculator
          </h3>
          <p className="text-sm text-white/40">
            Compare automation vs. manual prospecting costs
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Volume Slider + Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-4"
        >
          {/* Volume Control */}
          <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-white/60">
                  Target Leads per Month
                </span>
                <span className="text-2xl font-bold text-cyan-400">
                  {leadsPerMonth[0]}
                </span>
              </div>
              <Slider
                value={leadsPerMonth}
                onValueChange={(val) => setLeadsPerMonth(Array.isArray(val) ? val : [val])}
                min={50}
                max={500}
                step={10}
                className="[&_[role=slider]]:bg-cyan-400 [&_[role=slider]]:border-cyan-400 [&_.bg-primary]:bg-cyan-500"
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-white/30">50</span>
                <span className="text-xs text-white/30">500</span>
              </div>
            </CardContent>
          </Card>

          {/* Tool Breakdown */}
          <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-white/80">
                Monthly Tool Costs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {costBreakdown.map((item, i) => (
                  <motion.div
                    key={item.tool}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white/80">
                          {item.tool}
                        </span>
                        {item.monthlyCost === 0 && (
                          <Badge
                            variant="secondary"
                            className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]"
                          >
                            FREE
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs text-white/40">
                        {item.description}
                      </div>
                      <div className="text-xs text-white/30 mt-0.5">
                        {item.creditsIncluded}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-white/80">
                        ${item.monthlyCost}/mo
                      </div>
                      {item.perLeadCost > 0 && (
                        <div className="text-xs text-white/40">
                          +${item.perLeadCost.toFixed(2)}/lead
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Total */}
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.1]">
                  <span className="text-sm font-semibold text-white/90">
                    Estimated Monthly Total
                  </span>
                  <span className="text-xl font-bold text-cyan-400">
                    ${totalEstimated.toFixed(0)}/mo
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Comparison Cards */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {/* Automation Cost */}
          <Card className="border-cyan-500/20 bg-cyan-500/[0.04] backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-xs uppercase tracking-wider text-cyan-400/60 font-medium mb-1">
                Automation Cost
              </div>
              <div className="text-3xl font-bold text-cyan-400">
                ${totalEstimated.toFixed(0)}
              </div>
              <div className="text-xs text-white/40 mt-1">per month</div>
              <div className="text-xs text-white/30 mt-2">
                ${(totalEstimated / leadsPerMonth[0]).toFixed(2)} per lead
              </div>
            </CardContent>
          </Card>

          {/* Manual Cost */}
          <Card className="border-rose-500/20 bg-rose-500/[0.04] backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-rose-400" />
              </div>
              <div className="text-xs uppercase tracking-wider text-rose-400/60 font-medium mb-1">
                Manual Prospecting
              </div>
              <div className="text-3xl font-bold text-rose-400">
                ${manualCost.toFixed(0)}
              </div>
              <div className="text-xs text-white/40 mt-1">per month</div>
              <div className="text-xs text-white/30 mt-2">
                {(leadsPerMonth[0] * manualHoursPerLead).toFixed(0)} hours @ $
                {hourlyRate}/hr
              </div>
            </CardContent>
          </Card>

          {/* Savings */}
          <Card className="border-emerald-500/20 bg-emerald-500/[0.04] backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                <TrendingDown className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-xs uppercase tracking-wider text-emerald-400/60 font-medium mb-1">
                Monthly Savings
              </div>
              <div className="text-3xl font-bold text-emerald-400">
                ${savings.toFixed(0)}
              </div>
              <div className="text-xs text-white/40 mt-1">
                {savingsPercent}% cost reduction
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs text-emerald-400/80 font-medium">
                  ${(savings * 12).toFixed(0)} saved annually
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

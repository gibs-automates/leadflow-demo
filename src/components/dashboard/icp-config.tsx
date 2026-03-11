"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Briefcase,
  Building2,
  Users,
  Code,
  MapPin,
  XCircle,
  Plus,
  Settings2,
  FileSpreadsheet,
} from "lucide-react";
import { icpFilters, type ICPFilter } from "@/lib/mock-data";

const categoryIcons: Record<string, typeof Briefcase> = {
  "Job Titles": Briefcase,
  Industries: Building2,
  "Company Size": Users,
  Technologies: Code,
  Locations: MapPin,
  "Exclude Keywords": XCircle,
};

const categoryColors: Record<string, string> = {
  "Job Titles": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Industries: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "Company Size": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Technologies: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Locations: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Exclude Keywords": "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

export function ICPConfig() {
  const [filters, setFilters] = useState<ICPFilter[]>(icpFilters);
  const [newKeyword, setNewKeyword] = useState<Record<string, string>>({});

  const toggleFilter = (id: string) => {
    setFilters((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f))
    );
  };

  const removeKeyword = (filterId: string, keyword: string) => {
    setFilters((prev) =>
      prev.map((f) =>
        f.id === filterId
          ? { ...f, keywords: f.keywords.filter((k) => k !== keyword) }
          : f
      )
    );
  };

  const addKeyword = (filterId: string) => {
    const kw = newKeyword[filterId]?.trim();
    if (!kw) return;
    setFilters((prev) =>
      prev.map((f) =>
        f.id === filterId && !f.keywords.includes(kw)
          ? { ...f, keywords: [...f.keywords, kw] }
          : f
      )
    );
    setNewKeyword((prev) => ({ ...prev, [filterId]: "" }));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <Settings2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white/90">
              ICP Configuration
            </h3>
            <p className="text-sm text-white/40">
              Define your ideal customer profile — synced from Google Sheets
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08]">
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          <span className="text-xs text-white/50">Synced with Google Sheets</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </motion.div>

      {/* Filter Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filters.map((filter, i) => {
          const Icon = categoryIcons[filter.category] || Briefcase;
          const colorClass = categoryColors[filter.category] || "bg-white/10 text-white/60";

          return (
            <motion.div
              key={filter.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                className={`border-white/[0.08] bg-white/[0.03] backdrop-blur-sm transition-all duration-300 ${
                  !filter.enabled ? "opacity-50" : ""
                }`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-white/60" />
                      <CardTitle className="text-sm font-semibold text-white/80">
                        {filter.category}
                      </CardTitle>
                    </div>
                    <Switch
                      checked={filter.enabled}
                      onCheckedChange={() => toggleFilter(filter.id)}
                      className="data-[state=checked]:bg-cyan-500"
                    />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {filter.keywords.map((kw) => (
                      <Badge
                        key={kw}
                        variant="secondary"
                        className={`${colorClass} cursor-pointer hover:opacity-70 transition-opacity text-xs`}
                        onClick={() => removeKeyword(filter.id, kw)}
                      >
                        {kw}
                        <XCircle className="w-3 h-3 ml-1 opacity-60" />
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add keyword..."
                      value={newKeyword[filter.id] || ""}
                      onChange={(e) =>
                        setNewKeyword((prev) => ({
                          ...prev,
                          [filter.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") addKeyword(filter.id);
                      }}
                      className="h-8 text-xs bg-white/[0.04] border-white/[0.08] text-white/70 placeholder:text-white/25"
                    />
                    <button
                      onClick={() => addKeyword(filter.id)}
                      className="h-8 w-8 flex items-center justify-center rounded-md bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

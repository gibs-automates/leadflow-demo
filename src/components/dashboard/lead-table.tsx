"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Linkedin,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  Mail,
  Phone,
  Filter,
} from "lucide-react";
import { leads, type Lead } from "@/lib/mock-data";

function getScoreColor(score: number) {
  if (score >= 90) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
  if (score >= 80) return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
  if (score >= 70) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  return "text-rose-400 bg-rose-500/10 border-rose-500/20";
}

function EnrichmentBadge({ status }: { status: Lead["enrichmentStatus"] }) {
  const config = {
    enriched: {
      icon: CheckCircle2,
      label: "Enriched",
      className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    pending: {
      icon: Clock,
      label: "Pending",
      className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    failed: {
      icon: AlertCircle,
      label: "Failed",
      className: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    },
  }[status];

  return (
    <Badge variant="secondary" className={`${config.className} text-xs gap-1`}>
      <config.icon className="w-3 h-3" />
      {config.label}
    </Badge>
  );
}

function SourceIcon({ source }: { source: Lead["source"] }) {
  if (source === "linkedin") {
    return (
      <div className="w-6 h-6 rounded bg-[#0077b5]/20 flex items-center justify-center">
        <Linkedin className="w-3.5 h-3.5 text-[#0077b5]" />
      </div>
    );
  }
  return (
    <div className="w-6 h-6 rounded bg-[#14a800]/20 flex items-center justify-center">
      <ExternalLink className="w-3.5 h-3.5 text-[#14a800]" />
    </div>
  );
}

export function LeadTable() {
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase()) ||
      lead.title.toLowerCase().includes(search.toLowerCase());
    const matchesSource =
      sourceFilter === "all" || lead.source === sourceFilter;
    const matchesStatus =
      statusFilter === "all" || lead.enrichmentStatus === statusFilter;
    return matchesSearch && matchesSource && matchesStatus;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CardTitle className="text-base font-semibold text-white/90">
                Lead Database
              </CardTitle>
              <Badge
                variant="secondary"
                className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
              >
                {filtered.length} leads
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                <Input
                  placeholder="Search leads..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-8 w-48 text-xs bg-white/[0.04] border-white/[0.08] text-white/70 placeholder:text-white/25"
                />
              </div>
              <Select value={sourceFilter} onValueChange={(val) => setSourceFilter(val ?? "all")}>
                <SelectTrigger className="h-8 w-32 text-xs bg-white/[0.04] border-white/[0.08] text-white/70">
                  <Filter className="w-3 h-3 mr-1 text-white/30" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-white/10">
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="upwork">Upwork</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? "all")}>
                <SelectTrigger className="h-8 w-32 text-xs bg-white/[0.04] border-white/[0.08] text-white/70">
                  <Filter className="w-3 h-3 mr-1 text-white/30" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-white/10">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="enriched">Enriched</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left py-2.5 px-3 text-white/40 font-medium">Source</th>
                  <th className="text-left py-2.5 px-3 text-white/40 font-medium">Name</th>
                  <th className="text-left py-2.5 px-3 text-white/40 font-medium">Title</th>
                  <th className="text-left py-2.5 px-3 text-white/40 font-medium">Company</th>
                  <th className="text-center py-2.5 px-3 text-white/40 font-medium">ICP Score</th>
                  <th className="text-center py-2.5 px-3 text-white/40 font-medium">Contact</th>
                  <th className="text-center py-2.5 px-3 text-white/40 font-medium">Status</th>
                  <th className="text-left py-2.5 px-3 text-white/40 font-medium">Location</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead, i) => (
                  <motion.tr
                    key={lead.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="py-2.5 px-3">
                      <SourceIcon source={lead.source} />
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="text-white/90 font-medium group-hover:text-cyan-400 transition-colors">
                        {lead.name}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-white/60">{lead.title}</td>
                    <td className="py-2.5 px-3 text-white/60">{lead.company}</td>
                    <td className="py-2.5 px-3 text-center">
                      <Badge
                        variant="secondary"
                        className={`${getScoreColor(lead.icpScore)} text-xs font-semibold`}
                      >
                        {lead.icpScore}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center justify-center gap-1.5">
                        {lead.email && (
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              lead.emailVerified
                                ? "bg-emerald-500/10 text-emerald-400"
                                : "bg-amber-500/10 text-amber-400"
                            }`}
                            title={lead.emailVerified ? "Email verified" : "Email unverified"}
                          >
                            <Mail className="w-3 h-3" />
                          </div>
                        )}
                        {lead.phone && (
                          <div
                            className="w-5 h-5 rounded flex items-center justify-center bg-violet-500/10 text-violet-400"
                            title="Phone available"
                          >
                            <Phone className="w-3 h-3" />
                          </div>
                        )}
                        {!lead.email && !lead.phone && (
                          <span className="text-xs text-white/20">—</span>
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <EnrichmentBadge status={lead.enrichmentStatus} />
                    </td>
                    <td className="py-2.5 px-3 text-white/40 text-xs">
                      {lead.location}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Mock data for the Lead Pipeline Automation demo

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  source: "linkedin" | "upwork";
  email: string | null;
  emailVerified: boolean;
  phone: string | null;
  location: string;
  icpScore: number;
  enrichmentStatus: "enriched" | "pending" | "failed";
  addedDate: string;
  linkedinUrl?: string;
  upworkUrl?: string;
  skills: string[];
}

export interface PipelineRun {
  id: string;
  date: string;
  leadsFound: number;
  leadsEnriched: number;
  duplicatesSkipped: number;
  failedEnrichments: number;
  duration: string;
  status: "completed" | "running" | "failed";
}

export interface ICPFilter {
  id: string;
  category: string;
  keywords: string[];
  enabled: boolean;
}

export interface CostItem {
  tool: string;
  description: string;
  monthlyCost: number;
  creditsIncluded: string;
  perLeadCost: number;
}

export const leads: Lead[] = [
  {
    id: "L001",
    name: "Sarah Chen",
    title: "VP of Engineering",
    company: "TechVenture Inc.",
    source: "linkedin",
    email: "s.chen@techventure.io",
    emailVerified: true,
    phone: "+1 (415) 555-0142",
    location: "San Francisco, CA",
    icpScore: 96,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-10",
    skills: ["Python", "Cloud Architecture", "Team Leadership"],
  },
  {
    id: "L002",
    name: "Marcus Johnson",
    title: "CTO",
    company: "DataFlow Systems",
    source: "linkedin",
    email: "marcus@dataflow.com",
    emailVerified: true,
    phone: "+1 (212) 555-0198",
    location: "New York, NY",
    icpScore: 94,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-10",
    skills: ["Data Engineering", "AWS", "Microservices"],
  },
  {
    id: "L003",
    name: "Elena Rodriguez",
    title: "Head of Product",
    company: "ScaleUp AI",
    source: "linkedin",
    email: "elena.r@scaleupai.com",
    emailVerified: true,
    phone: null,
    location: "Austin, TX",
    icpScore: 91,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-09",
    skills: ["Product Management", "AI/ML", "SaaS"],
  },
  {
    id: "L004",
    name: "James Mitchell",
    title: "Full-Stack Developer",
    company: "Freelance",
    source: "upwork",
    email: null,
    emailVerified: false,
    phone: null,
    location: "London, UK",
    icpScore: 72,
    enrichmentStatus: "pending",
    addedDate: "2026-03-09",
    skills: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "L005",
    name: "Aisha Patel",
    title: "Director of Operations",
    company: "CloudNine Solutions",
    source: "linkedin",
    email: "a.patel@cloudnine.io",
    emailVerified: true,
    phone: "+1 (650) 555-0167",
    location: "Palo Alto, CA",
    icpScore: 89,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-09",
    skills: ["Operations", "Process Automation", "SaaS"],
  },
  {
    id: "L006",
    name: "David Kim",
    title: "Senior Automation Engineer",
    company: "Freelance",
    source: "upwork",
    email: "david.kim.eng@gmail.com",
    emailVerified: true,
    phone: null,
    location: "Seoul, South Korea",
    icpScore: 85,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-08",
    skills: ["n8n", "Zapier", "API Integration"],
  },
  {
    id: "L007",
    name: "Rachel Thompson",
    title: "Growth Lead",
    company: "PipelinePro",
    source: "linkedin",
    email: "rachel@pipelinepro.com",
    emailVerified: true,
    phone: "+1 (303) 555-0134",
    location: "Denver, CO",
    icpScore: 88,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-08",
    skills: ["Growth Marketing", "Sales Ops", "HubSpot"],
  },
  {
    id: "L008",
    name: "Omar Al-Rashid",
    title: "Founding Engineer",
    company: "NexGen Labs",
    source: "linkedin",
    email: null,
    emailVerified: false,
    phone: null,
    location: "Dubai, UAE",
    icpScore: 82,
    enrichmentStatus: "failed",
    addedDate: "2026-03-08",
    skills: ["Python", "FastAPI", "DevOps"],
  },
  {
    id: "L009",
    name: "Lisa Wang",
    title: "Data Science Lead",
    company: "QuantumMetrics",
    source: "linkedin",
    email: "lwang@quantummetrics.com",
    emailVerified: true,
    phone: "+1 (408) 555-0156",
    location: "San Jose, CA",
    icpScore: 93,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-07",
    skills: ["Data Science", "Python", "Machine Learning"],
  },
  {
    id: "L010",
    name: "Tom Bradley",
    title: "Automation Consultant",
    company: "Freelance",
    source: "upwork",
    email: "tom.b.consult@outlook.com",
    emailVerified: true,
    phone: null,
    location: "Toronto, Canada",
    icpScore: 78,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-07",
    skills: ["n8n", "Make", "Business Automation"],
  },
  {
    id: "L011",
    name: "Nina Kowalski",
    title: "VP of Sales",
    company: "SaaSify",
    source: "linkedin",
    email: "nina.k@saasify.com",
    emailVerified: true,
    phone: "+1 (617) 555-0189",
    location: "Boston, MA",
    icpScore: 90,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-07",
    skills: ["Sales Leadership", "CRM", "B2B SaaS"],
  },
  {
    id: "L012",
    name: "Carlos Mendes",
    title: "Technical Lead",
    company: "InnovateTech",
    source: "linkedin",
    email: null,
    emailVerified: false,
    phone: null,
    location: "Lisbon, Portugal",
    icpScore: 76,
    enrichmentStatus: "pending",
    addedDate: "2026-03-06",
    skills: ["Java", "Spring Boot", "Kubernetes"],
  },
  {
    id: "L013",
    name: "Jennifer Lee",
    title: "Head of Revenue",
    company: "GrowthEngine",
    source: "linkedin",
    email: "j.lee@growthengine.io",
    emailVerified: true,
    phone: "+1 (206) 555-0145",
    location: "Seattle, WA",
    icpScore: 92,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-06",
    skills: ["Revenue Operations", "Analytics", "Salesforce"],
  },
  {
    id: "L014",
    name: "Alex Novak",
    title: "Backend Developer",
    company: "Freelance",
    source: "upwork",
    email: "alex.novak.dev@gmail.com",
    emailVerified: true,
    phone: null,
    location: "Prague, Czech Republic",
    icpScore: 69,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-06",
    skills: ["Go", "gRPC", "Distributed Systems"],
  },
  {
    id: "L015",
    name: "Michelle Foster",
    title: "Chief Revenue Officer",
    company: "Apex Analytics",
    source: "linkedin",
    email: "mfoster@apexanalytics.com",
    emailVerified: true,
    phone: "+1 (312) 555-0178",
    location: "Chicago, IL",
    icpScore: 97,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-05",
    skills: ["Revenue Growth", "Enterprise Sales", "Strategy"],
  },
  {
    id: "L016",
    name: "Ryan O'Brien",
    title: "DevOps Manager",
    company: "CloudStack Pro",
    source: "linkedin",
    email: "robrien@cloudstackpro.com",
    emailVerified: true,
    phone: null,
    location: "Dublin, Ireland",
    icpScore: 80,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-05",
    skills: ["DevOps", "Terraform", "AWS"],
  },
  {
    id: "L017",
    name: "Priya Sharma",
    title: "AI Engineer",
    company: "Freelance",
    source: "upwork",
    email: null,
    emailVerified: false,
    phone: null,
    location: "Bangalore, India",
    icpScore: 74,
    enrichmentStatus: "pending",
    addedDate: "2026-03-05",
    skills: ["Python", "TensorFlow", "NLP"],
  },
  {
    id: "L018",
    name: "Daniel Foster",
    title: "Co-Founder & CEO",
    company: "LeadGenius AI",
    source: "linkedin",
    email: "dan@leadgenius.ai",
    emailVerified: true,
    phone: "+1 (510) 555-0123",
    location: "Oakland, CA",
    icpScore: 95,
    enrichmentStatus: "enriched",
    addedDate: "2026-03-04",
    skills: ["Entrepreneurship", "AI", "Go-to-Market"],
  },
];

export const pipelineRuns: PipelineRun[] = [
  { id: "R001", date: "Mar 10", leadsFound: 47, leadsEnriched: 42, duplicatesSkipped: 12, failedEnrichments: 5, duration: "8m 34s", status: "completed" },
  { id: "R002", date: "Mar 3", leadsFound: 52, leadsEnriched: 45, duplicatesSkipped: 8, failedEnrichments: 7, duration: "9m 12s", status: "completed" },
  { id: "R003", date: "Feb 24", leadsFound: 38, leadsEnriched: 35, duplicatesSkipped: 15, failedEnrichments: 3, duration: "7m 48s", status: "completed" },
  { id: "R004", date: "Feb 17", leadsFound: 61, leadsEnriched: 54, duplicatesSkipped: 6, failedEnrichments: 7, duration: "11m 05s", status: "completed" },
  { id: "R005", date: "Feb 10", leadsFound: 44, leadsEnriched: 40, duplicatesSkipped: 9, failedEnrichments: 4, duration: "8m 22s", status: "completed" },
  { id: "R006", date: "Feb 3", leadsFound: 55, leadsEnriched: 48, duplicatesSkipped: 11, failedEnrichments: 7, duration: "10m 01s", status: "completed" },
  { id: "R007", date: "Jan 27", leadsFound: 33, leadsEnriched: 30, duplicatesSkipped: 18, failedEnrichments: 3, duration: "6m 45s", status: "completed" },
  { id: "R008", date: "Jan 20", leadsFound: 49, leadsEnriched: 44, duplicatesSkipped: 7, failedEnrichments: 5, duration: "9m 38s", status: "completed" },
];

export const icpFilters: ICPFilter[] = [
  { id: "F001", category: "Job Titles", keywords: ["CTO", "VP Engineering", "Head of Product", "Director of Operations", "Chief Revenue Officer", "Growth Lead"], enabled: true },
  { id: "F002", category: "Industries", keywords: ["SaaS", "AI/ML", "FinTech", "HealthTech", "MarTech", "DevTools"], enabled: true },
  { id: "F003", category: "Company Size", keywords: ["11-50", "51-200", "201-500"], enabled: true },
  { id: "F004", category: "Technologies", keywords: ["Python", "Node.js", "React", "AWS", "Kubernetes", "n8n", "Zapier"], enabled: true },
  { id: "F005", category: "Locations", keywords: ["United States", "Canada", "United Kingdom", "Europe", "Australia"], enabled: true },
  { id: "F006", category: "Exclude Keywords", keywords: ["Intern", "Junior", "Entry Level", "Student"], enabled: true },
];

export const costBreakdown: CostItem[] = [
  { tool: "Apify", description: "Web scraping actors (LinkedIn + Upwork)", monthlyCost: 49, creditsIncluded: "100 actor runs/mo", perLeadCost: 0.12 },
  { tool: "Apollo.io", description: "Email finding & verification", monthlyCost: 79, creditsIncluded: "300 credits/mo", perLeadCost: 0.26 },
  { tool: "n8n", description: "Workflow automation (self-hosted)", monthlyCost: 0, creditsIncluded: "Unlimited", perLeadCost: 0 },
  { tool: "Google Sheets", description: "ICP config & lead storage", monthlyCost: 0, creditsIncluded: "Free tier", perLeadCost: 0 },
  { tool: "Supabase", description: "Database for dedup & storage", monthlyCost: 0, creditsIncluded: "Self-hosted", perLeadCost: 0 },
];

export const weeklyLeadData = [
  { week: "Jan 20", linkedin: 32, upwork: 17, total: 49 },
  { week: "Jan 27", linkedin: 21, upwork: 12, total: 33 },
  { week: "Feb 3", linkedin: 36, upwork: 19, total: 55 },
  { week: "Feb 10", linkedin: 29, upwork: 15, total: 44 },
  { week: "Feb 17", linkedin: 40, upwork: 21, total: 61 },
  { week: "Feb 24", linkedin: 24, upwork: 14, total: 38 },
  { week: "Mar 3", linkedin: 35, upwork: 17, total: 52 },
  { week: "Mar 10", linkedin: 30, upwork: 17, total: 47 },
];

export const enrichmentBreakdown = [
  { name: "Verified Email", value: 72, color: "#22d3ee" },
  { name: "Phone Found", value: 45, color: "#a78bfa" },
  { name: "Full Profile", value: 58, color: "#34d399" },
  { name: "Partial Data", value: 18, color: "#fbbf24" },
  { name: "Failed", value: 7, color: "#f87171" },
];

export const sourceDistribution = [
  { name: "LinkedIn", value: 68, color: "#0077b5" },
  { name: "Upwork", value: 32, color: "#14a800" },
];

import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "04",
  "folder": "04-revosuite-business",
  "appName": "RevoSuite",
  "domain": "Business Dashboard",
  "heroHeadline": "Your business command center",
  "heroSubtitle": "Monitor company performance, active projects, and team productivity from a single executive view.",
  "features": [
    {
      "icon": "Activity",
      "title": "Real-time Metrics",
      "description": "Watch your business KPIs change live as work gets done."
    },
    {
      "icon": "Briefcase",
      "title": "Project Oversight",
      "description": "Track the health, budget, and progress of all ongoing initiatives."
    },
    {
      "icon": "Users",
      "title": "Team Activity",
      "description": "See who is working on what and ensure resources are properly allocated."
    },
    {
      "icon": "Target",
      "title": "Goal Tracking",
      "description": "Set company-wide targets and monitor your progress towards them."
    }
  ],
  "stats": [
    {
      "label": "Total Revenue",
      "value": "Rp 1.25B",
      "trend": "+18%"
    },
    {
      "label": "Active Projects",
      "value": "12",
      "trend": "+2"
    },
    {
      "label": "Team Members",
      "value": "45",
      "trend": "+5"
    },
    {
      "label": "Task Completion",
      "value": "92%",
      "trend": "+4%"
    }
  ],
  "tableColumns": [
    {
      "key": "project",
      "label": "Project"
    },
    {
      "key": "manager",
      "label": "Manager"
    },
    {
      "key": "progress",
      "label": "Progress"
    },
    {
      "key": "deadline",
      "label": "Deadline"
    },
    {
      "key": "budget",
      "label": "Budget"
    },
    {
      "key": "status",
      "label": "Status"
    }
  ],
  "tableRows": [
    {
      "id": "PRJ-01",
      "project": "Website Redesign",
      "manager": "Rina Amelia",
      "progress": "85%",
      "deadline": "2026-05-15",
      "budget": "Rp 45.000.000",
      "status": "On Track"
    },
    {
      "id": "PRJ-02",
      "project": "Q3 Marketing Campaign",
      "manager": "Doni Pratama",
      "progress": "40%",
      "deadline": "2026-06-01",
      "budget": "Rp 120.000.000",
      "status": "At Risk"
    },
    {
      "id": "PRJ-03",
      "project": "Mobile App Launch",
      "manager": "Kevin Wijaya",
      "progress": "100%",
      "deadline": "2026-04-20",
      "budget": "Rp 250.000.000",
      "status": "Completed"
    },
    {
      "id": "PRJ-04",
      "project": "Office Relocation",
      "manager": "Sarah Hidayat",
      "progress": "20%",
      "deadline": "2026-07-10",
      "budget": "Rp 500.000.000",
      "status": "On Track"
    },
    {
      "id": "PRJ-05",
      "project": "ISO Certification",
      "manager": "Budi Santoso",
      "progress": "60%",
      "deadline": "2026-05-30",
      "budget": "Rp 30.000.000",
      "status": "Paused"
    },
    {
      "id": "PRJ-06",
      "project": "Cloud Migration",
      "manager": "Arief Rachman",
      "progress": "75%",
      "deadline": "2026-05-05",
      "budget": "Rp 85.000.000",
      "status": "On Track"
    },
    {
      "id": "PRJ-07",
      "project": "Product Onboarding Revamp",
      "manager": "Rina Amelia",
      "progress": "10%",
      "deadline": "2026-06-15",
      "budget": "Rp 25.000.000",
      "status": "On Track"
    },
    {
      "id": "PRJ-08",
      "project": "Annual Client Gathering",
      "manager": "Doni Pratama",
      "progress": "90%",
      "deadline": "2026-04-30",
      "budget": "Rp 150.000.000",
      "status": "On Track"
    }
  ],
  "statuses": [
    "On Track",
    "At Risk",
    "Completed",
    "Paused"
  ],
  "ctaHeadline": "Get a clearer picture of your company",
  "ctaSubtitle": "Bring your data together and make smarter executive decisions.",
  "ctaButtonText": "Open Dashboard",
  "readmeDescription": "An executive business dashboard summarizing revenue, active projects, and team operations.",
  "readmeFeaturesList": [
    "High-level KPI tracking",
    "Project status overview",
    "Team activity monitoring",
    "Dark mode UI"
  ],
  "theme": {
    "heroLayout": "centered",
    "navStyle": "glass",
    "cardStyle": "minimal",
    "primary": "#0ea5e9",
    "secondary": "#06b6d4",
    "accent": "#f8fafc",
    "background": "#0f172a",
    "text": "#e2e8f0",
    "heroGradient": "linear-gradient(135deg, rgba(14, 165, 233, 0.98) 0%, rgba(6, 182, 212, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(6, 182, 212, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(248, 250, 252, 0.14) 0%, transparent 28%)",
    "surface": "rgba(14, 165, 233, 0.05)",
    "surfaceStrong": "rgba(14, 165, 233, 0.08)",
    "border": "rgba(14, 165, 233, 0.12)",
    "borderStrong": "rgba(14, 165, 233, 0.22)",
    "softText": "rgba(226, 232, 240, 0.72)",
    "primarySoft": "rgba(14, 165, 233, 0.12)",
    "secondarySoft": "rgba(6, 182, 212, 0.12)",
    "secondaryStrong": "rgba(6, 182, 212, 0.18)",
    "accentSoft": "rgba(248, 250, 252, 0.8)"
  }
};

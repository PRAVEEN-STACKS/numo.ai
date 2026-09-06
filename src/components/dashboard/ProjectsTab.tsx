import { motion } from "framer-motion";
import {
  Briefcase,
  Clock,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Plus,
  Filter,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    name: "E-commerce Dashboard",
    client: "RetailPro Solutions",
    description: "Building a comprehensive admin dashboard for e-commerce management with analytics and inventory tracking.",
    status: "in_progress",
    progress: 75,
    milestones: [
      { name: "Phase 1 - Research", status: "completed", amount: 600 },
      { name: "Phase 2 - UI Components", status: "completed", amount: 850 },
      { name: "Phase 3 - Integration", status: "in_progress", amount: 950 },
      { name: "Phase 4 - Testing", status: "pending", amount: 800 },
    ],
    totalValue: 3200,
    dueDate: "Feb 15, 2024",
    messages: 12,
  },
  {
    id: 2,
    name: "Mobile App UI Design",
    client: "StartupX",
    description: "Complete UI/UX design for a fitness tracking mobile application with social features.",
    status: "in_progress",
    progress: 40,
    milestones: [
      { name: "Phase 1 - Wireframes", status: "completed", amount: 560 },
      { name: "Phase 2 - Design", status: "in_progress", amount: 840 },
      { name: "Phase 3 - Prototyping", status: "pending", amount: 700 },
      { name: "Phase 4 - Handoff", status: "pending", amount: 500 },
      { name: "Phase 5 - Revisions", status: "pending", amount: 200 },
    ],
    totalValue: 2800,
    dueDate: "Feb 28, 2024",
    messages: 8,
  },
  {
    id: 3,
    name: "API Integration Project",
    client: "DataFlow Inc.",
    description: "RESTful API integration with third-party services including payment gateways and analytics.",
    status: "in_progress",
    progress: 90,
    milestones: [
      { name: "Phase 1 - Setup", status: "completed", amount: 300 },
      { name: "Phase 2 - Core APIs", status: "completed", amount: 500 },
      { name: "Phase 3 - Payment Gateway", status: "completed", amount: 400 },
      { name: "Phase 4 - Final Delivery", status: "in_progress", amount: 300 },
    ],
    totalValue: 1500,
    dueDate: "Feb 8, 2024",
    messages: 5,
  },
];

export function ProjectsTab() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </span>
        );
      case "in_progress":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
            <Clock className="w-3 h-3" />
            In Progress
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
            <AlertTriangle className="w-3 h-3" />
            Pending
          </span>
        );
      default:
        return null;
    }
  };

  const getMilestoneIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-success" />;
      case "in_progress":
        return <Clock className="w-4 h-4 text-secondary" />;
      default:
        return <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">Projects</h1>
          <p className="text-muted-foreground">Manage your active and completed projects</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="hero">
            <Plus className="w-4 h-4" />
            Browse Projects
          </Button>
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
            <Briefcase className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="text-2xl font-bold">3</p>
            <p className="text-sm text-muted-foreground">Active Projects</p>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold">12</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
            <span className="text-primary-foreground font-bold">₹</span>
          </div>
          <div>
            <p className="text-2xl font-bold gradient-text">₹7,500</p>
            <p className="text-sm text-muted-foreground">Total Value</p>
          </div>
        </div>
      </div>

      {/* Project Cards */}
      <div className="space-y-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden hover-lift"
          >
            {/* Project Header */}
            <div className="p-6 border-b border-border">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-semibold">{project.name}</h3>
                    {getStatusBadge(project.status)}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{project.client}</p>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-sm font-medium">{project.messages}</span>
                  </button>
                  <Button variant="outline" size="sm">
                    View Details
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    className="h-full gradient-bg rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="p-6">
              <h4 className="font-semibold mb-4">Milestones</h4>
              <div className="space-y-3">
                {project.milestones.map((milestone, mIndex) => (
                  <div
                    key={mIndex}
                    className={`flex items-center justify-between p-3 rounded-xl transition-colors ${milestone.status === "in_progress" ? "bg-secondary/5 border border-secondary/20" :
                      milestone.status === "completed" ? "bg-muted/50" : "bg-transparent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {getMilestoneIcon(milestone.status)}
                      <span className={`text-sm ${milestone.status === "completed" ? "text-muted-foreground line-through" : "font-medium"
                        }`}>
                        {milestone.name}
                      </span>
                    </div>
                    <span className={`font-semibold ${milestone.status === "completed" ? "text-success" :
                      milestone.status === "in_progress" ? "text-secondary" : "text-muted-foreground"
                      }`}>
                      ₹{milestone.amount}
                    </span>
                  </div>
                ))}
              </div>

              {/* Project Footer */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="font-medium">{project.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="font-bold gradient-text text-xl">₹{project.totalValue.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

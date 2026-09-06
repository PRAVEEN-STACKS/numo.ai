import { motion } from "framer-motion";
import {
  TrendingUp,
  IndianRupee,
  CheckCircle2,
  Clock,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Earnings",
    value: "₹4,280",
    change: "+12.5%",
    isPositive: true,
    icon: IndianRupee,
    gradient: "from-primary to-secondary",
  },
  {
    title: "Completed Tasks",
    value: "47",
    change: "+8",
    isPositive: true,
    icon: CheckCircle2,
    gradient: "from-secondary to-accent",
  },
  {
    title: "Active Projects",
    value: "3",
    change: "2 pending",
    isPositive: true,
    icon: Clock,
    gradient: "from-accent to-primary",
  },
  {
    title: "Badges Earned",
    value: "12",
    change: "+2 this week",
    isPositive: true,
    icon: Award,
    gradient: "from-success to-primary",
  },
];

const recentActivity = [
  {
    type: "payment",
    title: "Milestone Payment Received",
    description: "E-commerce Dashboard - Phase 2",
    amount: "+₹850",
    time: "2 hours ago",
    icon: IndianRupee,
  },
  {
    type: "task",
    title: "Task Completed",
    description: "UI Component Library",
    amount: "+15 XP",
    time: "5 hours ago",
    icon: CheckCircle2,
  },
  {
    type: "badge",
    title: "New Badge Earned",
    description: "React Expert - Level 2",
    amount: null,
    time: "1 day ago",
    icon: Award,
  },
  {
    type: "review",
    title: "5-Star Review",
    description: "From client: TechCorp Inc.",
    amount: null,
    time: "2 days ago",
    icon: Star,
  },
];

const activeProjects = [
  {
    name: "E-commerce Dashboard",
    client: "RetailPro Solutions",
    progress: 75,
    milestone: "Phase 3 of 4",
    dueDate: "Feb 15, 2024",
    value: "₹3,200",
  },
  {
    name: "Mobile App UI Design",
    client: "StartupX",
    progress: 40,
    milestone: "Phase 2 of 5",
    dueDate: "Feb 28, 2024",
    value: "₹2,800",
  },
  {
    name: "API Integration",
    client: "DataFlow Inc.",
    progress: 90,
    milestone: "Phase 4 of 4",
    dueDate: "Feb 8, 2024",
    value: "₹1,500",
  },
];

export function OverviewTab() {
  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">
            Welcome back, <span className="gradient-text">Praveen</span>!
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your freelance journey today.
          </p>
        </div>
        <Button variant="hero">
          <TrendingUp className="w-4 h-4" />
          View Analytics
        </Button>
      </div>

      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${stat.isPositive ? "text-success" : "text-destructive"}`}>
                {stat.isPositive ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
            <p className="font-display text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Active Projects */}
        <div className="lg:col-span-2 bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="font-display text-lg font-semibold">Active Projects</h2>
          </div>
          <div className="divide-y divide-border">
            {activeProjects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 hover:bg-muted/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">{project.client}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold gradient-text">{project.value}</p>
                    <p className="text-xs text-muted-foreground">Due: {project.dueDate}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{project.milestone}</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                      className="h-full gradient-bg rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="font-display text-lg font-semibold">Recent Activity</h2>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${activity.type === "payment" ? "bg-success/10 text-success" :
                      activity.type === "task" ? "bg-secondary/10 text-secondary" :
                        activity.type === "badge" ? "bg-warning/10 text-warning" :
                          "bg-primary/10 text-primary"
                    }`}>
                    <activity.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{activity.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                  {activity.amount && (
                    <span className={`text-sm font-semibold ${activity.amount.startsWith("+") ? "text-success" : ""
                      }`}>
                      {activity.amount}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

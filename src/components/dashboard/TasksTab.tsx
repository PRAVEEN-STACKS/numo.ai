import { motion } from "framer-motion";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertCircle,
  Star,
  Filter,
  Search,
  ArrowRight,
  Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const tasks = [
  {
    id: 1,
    title: "Create React Button Component",
    category: "Frontend Development",
    difficulty: "Easy",
    reward: 25,
    xp: 15,
    estimatedTime: "30 min",
    status: "available",
    skills: ["React", "CSS", "TypeScript"],
    aiMatch: 95,
  },
  {
    id: 2,
    title: "Design Login Form UI",
    category: "UI/UX Design",
    difficulty: "Easy",
    reward: 30,
    xp: 20,
    estimatedTime: "45 min",
    status: "available",
    skills: ["Figma", "UI Design"],
    aiMatch: 88,
  },
  {
    id: 3,
    title: "Write API Documentation",
    category: "Technical Writing",
    difficulty: "Medium",
    reward: 45,
    xp: 30,
    estimatedTime: "1 hour",
    status: "in_progress",
    skills: ["Documentation", "REST APIs"],
    aiMatch: 72,
  },
  {
    id: 4,
    title: "Build Dashboard Widget",
    category: "Frontend Development",
    difficulty: "Medium",
    reward: 60,
    xp: 40,
    estimatedTime: "2 hours",
    status: "completed",
    skills: ["React", "Charts", "Data Viz"],
    aiMatch: 91,
  },
  {
    id: 5,
    title: "Review Code Pull Request",
    category: "Code Review",
    difficulty: "Easy",
    reward: 20,
    xp: 10,
    estimatedTime: "20 min",
    status: "available",
    skills: ["JavaScript", "Code Review"],
    aiMatch: 85,
  },
];

export function TasksTab() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </span>
        );
      case "in_progress":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
            <Clock className="w-3 h-3" />
            In Progress
          </span>
        );
      case "available":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <AlertCircle className="w-3 h-3" />
            Available
          </span>
        );
      default:
        return null;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-success";
      case "Medium":
        return "text-warning";
      case "Hard":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">Microtasks</h1>
          <p className="text-muted-foreground">AI-matched tasks to build your skills and portfolio</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="w-48 lg:w-64 pl-10 pr-4 py-2 bg-card border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-bg rounded-2xl p-6 text-primary-foreground"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-1">AI Task Matching Active</h3>
            <p className="text-sm text-primary-foreground/80">
              Numo's AI has found 3 new tasks matching your skills today. Complete them to earn badges!
            </p>
          </div>
          <Button className="bg-white text-primary hover:bg-white/90" size="sm">
            View Matches
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 text-center">
          <p className="text-2xl font-bold gradient-text">47</p>
          <p className="text-sm text-muted-foreground">Completed</p>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 text-center">
          <p className="text-2xl font-bold text-secondary">2</p>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 text-center">
          <p className="text-2xl font-bold text-success">₹1,240</p>
          <p className="text-sm text-muted-foreground">Earned</p>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 text-center">
          <p className="text-2xl font-bold text-warning">680 XP</p>
          <p className="text-sm text-muted-foreground">Experience</p>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift ${task.status === "completed" ? "opacity-60" : ""
              }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              {/* Task Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="font-semibold">{task.title}</h3>
                  {getStatusBadge(task.status)}
                  <span className={`text-xs font-medium ${getDifficultyColor(task.difficulty)}`}>
                    {task.difficulty}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{task.category}</p>
                <div className="flex flex-wrap gap-2">
                  {task.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded-md bg-muted text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Match Score */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/5 border border-primary/10">
                <Brain className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{task.aiMatch}% Match</span>
              </div>

              {/* Rewards */}
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="font-bold text-success">₹{task.reward}</p>
                  <p className="text-xs text-muted-foreground">Reward</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-warning">+{task.xp} XP</p>
                  <p className="text-xs text-muted-foreground">Experience</p>
                </div>
                <div className="text-center">
                  <p className="font-medium">{task.estimatedTime}</p>
                  <p className="text-xs text-muted-foreground">Est. Time</p>
                </div>
              </div>

              {/* Action */}
              <Button
                variant={task.status === "available" ? "hero" : "outline"}
                size="sm"
                disabled={task.status === "completed"}
              >
                {task.status === "available" ? "Start Task" :
                  task.status === "in_progress" ? "Continue" : "Completed"}
                {task.status !== "completed" && <ArrowRight className="w-4 h-4 ml-1" />}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" size="lg">
          Load More Tasks
        </Button>
      </div>
    </div>
  );
}

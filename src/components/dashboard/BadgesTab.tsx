import { motion } from "framer-motion";
import {
  Award,
  Star,
  Trophy,
  Zap,
  Code2,
  Palette,
  MessageSquare,
  Users,
  TrendingUp,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const earnedBadges = [
  {
    name: "React Expert",
    level: 2,
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    description: "Demonstrated advanced React skills through verified projects",
    earnedDate: "Jan 15, 2024",
  },
  {
    name: "Quick Responder",
    level: 3,
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    description: "Consistently responds to clients within 2 hours",
    earnedDate: "Jan 20, 2024",
  },
  {
    name: "UI/UX Designer",
    level: 1,
    icon: Palette,
    color: "from-purple-500 to-pink-500",
    description: "Completed design-focused microtasks with high ratings",
    earnedDate: "Jan 25, 2024",
  },
  {
    name: "Top Communicator",
    level: 2,
    icon: MessageSquare,
    color: "from-green-500 to-teal-500",
    description: "Excellent client communication skills verified by reviews",
    earnedDate: "Jan 28, 2024",
  },
  {
    name: "Team Player",
    level: 1,
    icon: Users,
    color: "from-indigo-500 to-blue-500",
    description: "Successfully collaborated on team projects",
    earnedDate: "Feb 1, 2024",
  },
  {
    name: "Rising Star",
    level: 1,
    icon: TrendingUp,
    color: "from-primary to-secondary",
    description: "Achieved 5-star rating on first 10 projects",
    earnedDate: "Feb 2, 2024",
  },
];

const lockedBadges = [
  {
    name: "Full Stack Master",
    icon: Code2,
    color: "from-gray-400 to-gray-500",
    requirement: "Complete 5 full-stack projects",
    progress: 60,
  },
  {
    name: "Top Rated",
    icon: Star,
    color: "from-gray-400 to-gray-500",
    requirement: "Maintain 5-star rating for 20+ projects",
    progress: 45,
  },
  {
    name: "Elite Freelancer",
    icon: Trophy,
    color: "from-gray-400 to-gray-500",
    requirement: "Earn ₹10,000+ on the platform",
    progress: 42,
  },
];

export function BadgesTab() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">Badges & Achievements</h1>
          <p className="text-muted-foreground">Your verified skills and accomplishments</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border">
            <Award className="w-5 h-5 text-primary" />
            <span className="font-semibold">{earnedBadges.length}</span>
            <span className="text-muted-foreground text-sm">Badges Earned</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 text-center">
          <div className="w-16 h-16 rounded-full gradient-bg mx-auto mb-4 flex items-center justify-center">
            <Trophy className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="font-display text-3xl font-bold gradient-text">12</p>
          <p className="text-muted-foreground text-sm">Total Badges</p>
        </div>
        <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 text-center">
          <div className="w-16 h-16 rounded-full bg-warning/10 mx-auto mb-4 flex items-center justify-center">
            <Star className="w-8 h-8 text-warning" />
          </div>
          <p className="font-display text-3xl font-bold">4.9</p>
          <p className="text-muted-foreground text-sm">Average Rating</p>
        </div>
        <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 text-center">
          <div className="w-16 h-16 rounded-full bg-success/10 mx-auto mb-4 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-success" />
          </div>
          <p className="font-display text-3xl font-bold">Top 15%</p>
          <p className="text-muted-foreground text-sm">Platform Ranking</p>
        </div>
      </div>

      {/* Earned Badges */}
      <div>
        <h2 className="font-display text-xl font-semibold mb-6">Earned Badges</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {earnedBadges.map((badge, index) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <badge.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{badge.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      Lvl {badge.level}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{badge.earnedDate}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Locked Badges */}
      <div>
        <h2 className="font-display text-xl font-semibold mb-6">Upcoming Badges</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {lockedBadges.map((badge, index) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border/50 opacity-75"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center`}>
                    <badge.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                    <Lock className="w-3 h-3 text-muted-foreground" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{badge.name}</h3>
                  <p className="text-xs text-muted-foreground">{badge.requirement}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{badge.progress}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-muted-foreground/30 rounded-full"
                    style={{ width: `${badge.progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-muted/30 rounded-2xl p-8 text-center border border-border/50">
        <Award className="w-12 h-12 text-primary mx-auto mb-4" />
        <h3 className="font-display text-xl font-semibold mb-2">Keep Building Your Reputation</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Complete more microtasks and projects to earn badges and improve your ranking on the platform.
        </p>
        <Button variant="hero">Browse Available Tasks</Button>
      </div>
    </div>
  );
}

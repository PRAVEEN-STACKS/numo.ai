import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  Wallet,
  Briefcase,
  TrendingUp,
  Star,
  ArrowLeft,
  Edit2,
  Camera,
  ChevronRight,
  IndianRupee,
  CreditCard,
  Download,
  ExternalLink,
  Code2,
  Palette,
  MessageSquare,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import numoLogo from "@/assets/numo-logo.png";

// Mock data for Arun
const profileData = {
  name: "Arun",
  email: "arun@numo.com",
  phone: "+91 98765 43210",
  location: "Chennai, India",
  joinedDate: "January 2024",
  avatar: "A",
  bio: "Full-stack developer passionate about creating seamless user experiences. Specialized in React, Node.js, and cloud technologies.",
  skills: ["React", "TypeScript", "Node.js", "Python", "UI/UX Design"],
  rating: 4.9,
  completedProjects: 24,
  totalEarnings: 12450,
  availableBalance: 3250,
  pendingPayments: 1500,
};

const badges = [
  { name: "React Expert", level: 2, icon: Code2, color: "from-blue-500 to-cyan-500" },
  { name: "Quick Responder", level: 3, icon: Zap, color: "from-yellow-500 to-orange-500" },
  { name: "UI/UX Designer", level: 1, icon: Palette, color: "from-purple-500 to-pink-500" },
  { name: "Top Communicator", level: 2, icon: MessageSquare, color: "from-green-500 to-teal-500" },
];

const transactions = [
  { id: 1, type: "earning", description: "E-commerce Dashboard - Milestone 3", amount: 450, date: "Jan 28, 2024", status: "completed" },
  { id: 2, type: "withdrawal", description: "Withdrawal to Bank Account", amount: -500, date: "Jan 25, 2024", status: "completed" },
  { id: 3, type: "earning", description: "Mobile App UI Design", amount: 800, date: "Jan 22, 2024", status: "completed" },
  { id: 4, type: "pending", description: "API Integration Project - Milestone 2", amount: 650, date: "Jan 30, 2024", status: "pending" },
  { id: 5, type: "earning", description: "Landing Page Development", amount: 350, date: "Jan 18, 2024", status: "completed" },
];

const projects = [
  { id: 1, name: "E-commerce Dashboard", client: "TechCorp", status: "In Progress", progress: 75, earnings: 1200 },
  { id: 2, name: "Mobile App UI Design", client: "StartupX", status: "Completed", progress: 100, earnings: 800 },
  { id: 3, name: "API Integration", client: "DataFlow Inc", status: "In Progress", progress: 45, earnings: 950 },
  { id: 4, name: "Landing Page", client: "MarketPro", status: "Completed", progress: 100, earnings: 350 },
];

const portfolioItems = [
  { id: 1, title: "E-commerce Platform", category: "Web Development", image: "🛒" },
  { id: 2, title: "Finance Dashboard", category: "UI/UX Design", image: "📊" },
  { id: 3, title: "Mobile Banking App", category: "Mobile Design", image: "📱" },
  { id: 4, title: "Social Media Platform", category: "Full Stack", image: "💬" },
];

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <img src={numoLogo} alt="Numo" className="h-10 w-auto" />
              <span className="brand-text text-xl font-black text-white">NUMO</span>
            </div>
            <Button variant="outline" size="sm">
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-8 shadow-lg border border-border mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-28 h-28 rounded-2xl gradient-bg flex items-center justify-center text-4xl font-bold text-primary-foreground">
                {profileData.avatar}
              </div>
              <button className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-card border-2 border-border flex items-center justify-center hover:bg-muted transition-colors">
                <Camera className="w-5 h-5" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-display text-3xl font-bold">{profileData.name}</h1>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  <Star className="w-4 h-4 fill-primary" />
                  {profileData.rating}
                </div>
              </div>
              <p className="text-muted-foreground mb-4">{profileData.bio}</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4" /> {profileData.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {profileData.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> Joined {profileData.joinedDate}
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-xl p-4 text-center">
                <p className="font-display text-2xl font-bold gradient-text">{profileData.completedProjects}</p>
                <p className="text-xs text-muted-foreground">Projects</p>
              </div>
              <div className="bg-muted/50 rounded-xl p-4 text-center">
                <p className="font-display text-2xl font-bold gradient-text">₹{profileData.totalEarnings.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Earned</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-card border border-border p-1 rounded-xl">
            <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
            <TabsTrigger value="earnings" className="rounded-lg">Earnings</TabsTrigger>
            <TabsTrigger value="projects" className="rounded-lg">Projects</TabsTrigger>
            <TabsTrigger value="portfolio" className="rounded-lg">Portfolio</TabsTrigger>
            <TabsTrigger value="badges" className="rounded-lg">Badges</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Wallet Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Available Balance</p>
                    <p className="font-display text-2xl font-bold">₹{profileData.availableBalance.toLocaleString()}</p>
                  </div>
                </div>
                <Button variant="hero" size="sm" className="w-full" onClick={() => setActiveTab("earnings")}>
                  Withdraw Funds
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </motion.div>

              {/* Pending Payments */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
                    <IndianRupee className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Payments</p>
                    <p className="font-display text-2xl font-bold">₹{profileData.pendingPayments.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">From 2 active milestones</p>
              </motion.div>

              {/* Badges Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Numo Badges</p>
                    <p className="font-display text-2xl font-bold">{badges.length}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full" onClick={() => setActiveTab("badges")}>
                  View All Badges
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl p-6 shadow-lg border border-border"
            >
              <h3 className="font-display text-lg font-semibold mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-2xl p-6 shadow-lg border border-border"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold">Recent Transactions</h3>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab("earnings")}>
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {transactions.slice(0, 3).map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${tx.type === "earning" ? "bg-success/20" : tx.type === "withdrawal" ? "bg-destructive/20" : "bg-warning/20"
                        }`}>
                        {tx.type === "earning" ? (
                          <TrendingUp className="w-5 h-5 text-success" />
                        ) : tx.type === "withdrawal" ? (
                          <Download className="w-5 h-5 text-destructive" />
                        ) : (
                          <IndianRupee className="w-5 h-5 text-warning" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">{tx.date}</p>
                      </div>
                    </div>
                    <span className={`font-semibold ${tx.amount > 0 ? "text-success" : "text-destructive"}`}>
                      {tx.amount > 0 ? "+" : ""}{tx.amount < 0 ? "-" : ""}₹{Math.abs(tx.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Earnings Tab */}
          <TabsContent value="earnings" className="space-y-6">
            {/* Earnings Summary */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border text-center">
                <div className="w-16 h-16 rounded-full gradient-bg mx-auto mb-4 flex items-center justify-center">
                  <IndianRupee className="w-8 h-8 text-primary-foreground" />
                </div>
                <p className="font-display text-3xl font-bold gradient-text">₹{profileData.totalEarnings.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm">Total Earnings</p>
              </div>
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border text-center">
                <div className="w-16 h-16 rounded-full bg-success/20 mx-auto mb-4 flex items-center justify-center">
                  <Wallet className="w-8 h-8 text-success" />
                </div>
                <p className="font-display text-3xl font-bold">₹{profileData.availableBalance.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm">Available Balance</p>
              </div>
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border text-center">
                <div className="w-16 h-16 rounded-full bg-warning/20 mx-auto mb-4 flex items-center justify-center">
                  <CreditCard className="w-8 h-8 text-warning" />
                </div>
                <p className="font-display text-3xl font-bold">₹{profileData.pendingPayments.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm">Pending Payments</p>
              </div>
            </div>

            {/* Withdrawal Section */}
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
              <h3 className="font-display text-lg font-semibold mb-4">Withdraw Funds</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 p-4 bg-muted/30 rounded-xl">
                  <p className="text-sm text-muted-foreground mb-1">Available to withdraw</p>
                  <p className="font-display text-2xl font-bold">₹{profileData.availableBalance.toLocaleString()}</p>
                </div>
                <Button variant="hero" size="lg" className="sm:self-end">
                  <Download className="w-5 h-5 mr-2" />
                  Withdraw to Bank
                </Button>
              </div>
            </div>

            {/* Transaction History */}
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
              <h3 className="font-display text-lg font-semibold mb-4">Transaction History</h3>
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tx.type === "earning" ? "bg-success/20" : tx.type === "withdrawal" ? "bg-destructive/20" : "bg-warning/20"
                        }`}>
                        {tx.type === "earning" ? (
                          <TrendingUp className="w-6 h-6 text-success" />
                        ) : tx.type === "withdrawal" ? (
                          <Download className="w-6 h-6 text-destructive" />
                        ) : (
                          <IndianRupee className="w-6 h-6 text-warning" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{tx.description}</p>
                        <p className="text-sm text-muted-foreground">{tx.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`font-semibold text-lg ${tx.amount > 0 ? "text-success" : "text-destructive"}`}>
                        {tx.amount > 0 ? "+" : ""}₹{Math.abs(tx.amount)}
                      </span>
                      <p className={`text-xs ${tx.status === "completed" ? "text-success" : "text-warning"}`}>
                        {tx.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="grid gap-4">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-2xl p-6 shadow-lg border border-border"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{project.name}</h3>
                      <p className="text-sm text-muted-foreground">Client: {project.client}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${project.status === "Completed"
                      ? "bg-success/20 text-success"
                      : "bg-warning/20 text-warning"
                      }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full gradient-bg rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Earnings: <span className="font-semibold text-foreground">₹{project.earnings}</span></span>
                    <Button variant="ghost" size="sm">
                      View Details
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {portfolioItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border group cursor-pointer"
                >
                  <div className="aspect-square bg-muted/50 flex items-center justify-center text-6xl">
                    {item.image}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Badges Tab */}
          <TabsContent value="badges" className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 shadow-lg border border-border text-center hover-lift"
                >
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${badge.color} mx-auto mb-4 flex items-center justify-center`}>
                    <badge.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{badge.name}</h3>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    Level {badge.level}
                  </span>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

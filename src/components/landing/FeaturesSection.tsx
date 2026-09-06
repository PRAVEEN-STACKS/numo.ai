import { motion } from "framer-motion";
import { 
  Bot, 
  ShieldCheck, 
  BadgeCheck, 
  Landmark,
  Users,
  BarChart3,
  Zap,
  HeartHandshake
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Matching",
    description: "Our intelligent AI analyzes your skills and automatically assigns tasks that match your expertise level.",
    gradient: "from-primary to-secondary",
  },
  {
    icon: ShieldCheck,
    title: "Secure Escrow System",
    description: "Every payment is protected through milestone-based escrow, ensuring fair compensation for your work.",
    gradient: "from-secondary to-accent",
  },
  {
    icon: BadgeCheck,
    title: "Verified Skill Badges",
    description: "Earn trust badges verified by AI and peer review, building credibility with every completed task.",
    gradient: "from-accent to-primary",
  },
  {
    icon: Landmark,
    title: "Milestone Payments",
    description: "Get paid as you progress with clear milestone tracking and optional partial withdrawals.",
    gradient: "from-primary to-success",
  },
  {
    icon: Users,
    title: "Community Verification",
    description: "Trusted peers validate your work quality, adding another layer of trust to your portfolio.",
    gradient: "from-success to-secondary",
  },
  {
    icon: BarChart3,
    title: "Portfolio Building",
    description: "Automatically build a professional portfolio with verified samples of your real work.",
    gradient: "from-secondary to-primary",
  },
  {
    icon: Zap,
    title: "Quick Microtasks",
    description: "Start earning immediately with bite-sized tasks perfectly suited for beginners.",
    gradient: "from-warning to-primary",
  },
  {
    icon: HeartHandshake,
    title: "Dispute Resolution",
    description: "Fair and transparent dispute handling with community support and platform moderation.",
    gradient: "from-primary to-accent",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Platform Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need to{" "}
            <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Numo combines AI intelligence with human trust verification to create 
            the most beginner-friendly freelancing experience.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <div className="relative bg-card rounded-2xl p-6 shadow-card hover-lift border border-border/50 h-full overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-semibold mb-2 relative">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed relative">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

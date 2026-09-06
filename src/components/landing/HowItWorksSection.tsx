import { motion } from "framer-motion";
import { 
  UserPlus, 
  Brain, 
  ClipboardCheck, 
  Award, 
  Briefcase, 
  Wallet,
  ArrowRight
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Sign Up & Skill Quiz",
    description: "Create your account and take our AI-powered skill assessment to showcase your abilities.",
    color: "bg-primary",
  },
  {
    icon: Brain,
    title: "AI Task Matching",
    description: "Numo's AI bot analyzes your skills and assigns microtasks perfectly suited to your expertise.",
    color: "bg-secondary",
  },
  {
    icon: ClipboardCheck,
    title: "Complete & Get Verified",
    description: "Finish your tasks and have them verified by AI and trusted peers for quality assurance.",
    color: "bg-accent",
  },
  {
    icon: Award,
    title: "Earn Badges & Portfolio",
    description: "Build a verified portfolio with real work samples and earn trust badges that prove your worth.",
    color: "bg-success",
  },
  {
    icon: Briefcase,
    title: "Land Real Projects",
    description: "Apply for larger client projects with confidence, backed by your verified track record.",
    color: "bg-warning",
  },
  {
    icon: Wallet,
    title: "Secure Milestone Payments",
    description: "Get paid through secure escrow with milestone-based releases and partial withdrawal options.",
    color: "bg-primary",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-1/2 right-0 w-1/2 h-px bg-gradient-to-l from-transparent via-secondary/20 to-transparent" />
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
            How It Works
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Your Path to{" "}
            <span className="gradient-text">Freelance Success</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From zero experience to verified professional — follow our proven 
            pathway to build trust and earn real money.
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-card rounded-2xl p-6 lg:p-8 shadow-card hover-lift border border-border/50 h-full">
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-sm font-bold shadow-md">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${step.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

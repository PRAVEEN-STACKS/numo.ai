import { motion } from "framer-motion";

const stats = [
  { value: "50K+", label: "Active Freelancers" },
  { value: "₹12M+", label: "Paid to Freelancers" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "150K+", label: "Tasks Completed" },
];

export function StatsSection() {
  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-5" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <p className="text-muted-foreground font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

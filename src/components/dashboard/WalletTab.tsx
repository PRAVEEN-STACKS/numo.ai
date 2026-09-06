import { motion } from "framer-motion";
import {
  Wallet as WalletIcon,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Building,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const walletStats = {
  available: 2430.5,
  pending: 1850.0,
  escrow: 3200.0,
  totalEarned: 12480.5,
};

const milestones = [
  {
    project: "E-commerce Dashboard",
    milestone: "Phase 2 - UI Components",
    amount: 850,
    status: "completed",
    date: "Feb 2, 2024",
  },
  {
    project: "E-commerce Dashboard",
    milestone: "Phase 3 - Integration",
    amount: 950,
    status: "pending",
    date: "Feb 15, 2024",
  },
  {
    project: "Mobile App UI",
    milestone: "Phase 1 - Wireframes",
    amount: 560,
    status: "completed",
    date: "Jan 28, 2024",
  },
  {
    project: "Mobile App UI",
    milestone: "Phase 2 - Design",
    amount: 840,
    status: "in_progress",
    date: "Feb 10, 2024",
  },
  {
    project: "API Integration",
    milestone: "Final Delivery",
    amount: 1500,
    status: "pending",
    date: "Feb 8, 2024",
  },
];

const transactions = [
  {
    type: "credit",
    description: "Milestone Payment - E-commerce Phase 2",
    amount: 850,
    date: "Feb 2, 2024",
    status: "completed",
  },
  {
    type: "debit",
    description: "Withdrawal to Bank Account",
    amount: 500,
    date: "Jan 30, 2024",
    status: "completed",
  },
  {
    type: "credit",
    description: "Milestone Payment - Mobile App Phase 1",
    amount: 560,
    date: "Jan 28, 2024",
    status: "completed",
  },
  {
    type: "debit",
    description: "Partial Withdrawal",
    amount: 300,
    date: "Jan 25, 2024",
    status: "completed",
  },
];

export function WalletTab() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case "in_progress":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
            <AlertCircle className="w-3 h-3" />
            In Progress
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">Wallet</h1>
          <p className="text-muted-foreground">Manage your earnings and withdrawals</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <ArrowDownLeft className="w-4 h-4" />
            Transaction History
          </Button>
          <Button variant="hero">
            <ArrowUpRight className="w-4 h-4" />
            Withdraw Funds
          </Button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <WalletIcon className="w-6 h-6 text-success" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Available Balance</span>
          </div>
          <p className="font-display text-3xl font-bold text-success">
            ₹{walletStats.available.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Ready to withdraw</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Pending</span>
          </div>
          <p className="font-display text-3xl font-bold text-warning">
            ₹{walletStats.pending.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Awaiting release</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <Building className="w-6 h-6 text-secondary" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">In Escrow</span>
          </div>
          <p className="font-display text-3xl font-bold text-secondary">
            ₹{walletStats.escrow.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Active projects</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover-lift"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Total Earned</span>
          </div>
          <p className="font-display text-3xl font-bold gradient-text">
            ₹{walletStats.totalEarned.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Lifetime earnings</p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Milestone Payments */}
        <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Milestone Payments</h2>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="divide-y divide-border">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{milestone.project}</p>
                    <p className="text-xs text-muted-foreground truncate mb-2">
                      {milestone.milestone}
                    </p>
                    {getStatusBadge(milestone.status)}
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-success">₹{milestone.amount}</p>
                    <p className="text-xs text-muted-foreground">{milestone.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent Transactions</h2>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="divide-y divide-border">
            {transactions.map((tx, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === "credit"
                      ? "bg-success/10 text-success"
                      : "bg-muted text-muted-foreground"
                    }`}>
                    {tx.type === "credit" ? (
                      <ArrowDownLeft className="w-5 h-5" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">{tx.date}</p>
                  </div>
                  <p className={`font-semibold ${tx.type === "credit" ? "text-success" : "text-foreground"
                    }`}>
                    {tx.type === "credit" ? "+" : "-"}₹{tx.amount}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Withdrawal Rules */}
      <div className="bg-muted/30 rounded-2xl p-6 border border-border/50">
        <h3 className="font-display text-lg font-semibold mb-4">Withdrawal Guidelines</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold text-sm">1</span>
            </div>
            <div>
              <p className="font-medium text-sm">Minimum Withdrawal</p>
              <p className="text-xs text-muted-foreground">₹50 minimum per withdrawal</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold text-sm">2</span>
            </div>
            <div>
              <p className="font-medium text-sm">Processing Time</p>
              <p className="text-xs text-muted-foreground">2-3 business days</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold text-sm">3</span>
            </div>
            <div>
              <p className="font-medium text-sm">Partial Withdrawals</p>
              <p className="text-xs text-muted-foreground">Up to 70% of pending funds</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold text-sm">4</span>
            </div>
            <div>
              <p className="font-medium text-sm">Service Fee</p>
              <p className="text-xs text-muted-foreground">2.5% platform fee on earnings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

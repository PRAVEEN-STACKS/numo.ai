import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Briefcase,
  ClipboardList,
  Wallet,
  Award,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import numoLogo from "@/assets/numo-logo.png";

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const sidebarLinks = [
  { id: "overview", name: "Overview", icon: Home },
  { id: "projects", name: "Projects", icon: Briefcase },
  { id: "tasks", name: "Tasks", icon: ClipboardList },
  { id: "wallet", name: "Wallet", icon: Wallet },
  { id: "badges", name: "Badges", icon: Award },
  { id: "settings", name: "Settings", icon: Settings },
];

export function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleLogout = () => {
    window.location.href = "/";
  };

  const handleProfileClick = () => {
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar overlay for mobile */}
      {isMobile && isSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isMobile && !isSidebarOpen ? -280 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`fixed lg:relative z-50 w-[280px] h-screen bg-card border-r border-border flex flex-col ${isMobile ? "shadow-xl" : ""
          }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-border flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <img src={numoLogo} alt="Numo" className="h-8 w-auto" />
            <span className="brand-text text-xl font-black text-white">NUMO</span>
          </a>
          {isMobile && (
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onTabChange(link.id);
                if (isMobile) setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === link.id
                ? "gradient-bg text-primary-foreground shadow-md"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
            >
              <link.icon className="w-5 h-5" />
              {link.name}
            </button>
          ))}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-border">
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 cursor-pointer hover:bg-muted transition-colors"
            onClick={handleProfileClick}
          >
            <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Arun</p>
              <p className="text-xs text-muted-foreground truncate">arun@numo.com</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleLogout();
              }}
              className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
              title="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              {isMobile && (
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search projects, tasks..."
                  className="w-64 lg:w-80 pl-10 pr-4 py-2 bg-muted rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              </button>
              <button
                onClick={handleProfileClick}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                  A
                </div>
                <span className="text-sm font-medium">Arun</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

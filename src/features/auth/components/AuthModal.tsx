import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode: "login" | "signup";
}

export function AuthModal({ isOpen, onClose, initialMode }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "Praveen",
    email: "praveenjsu@gmail.com",
    password: "",
  });

  const handleOAuthLogin = (provider: "google" | "apple" | "microsoft") => {
    const urls = {
      google: "https://accounts.google.com/o/oauth2/v2/auth?client_id=dummy&redirect_uri=https://numo.netlify.app&response_type=token&scope=email profile",
      apple: "https://appleid.apple.com/auth/authorize?client_id=dummy&redirect_uri=https://numo.netlify.app&response_type=code",
      microsoft: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=dummy&redirect_uri=https://numo.netlify.app&response_type=code",
    };
    window.location.href = urls[provider];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    // Redirect to skill assessment after login/signup
    window.location.href = "/skill-assessment";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50"
          />

          {/* Modal Container - ensures perfect centering */}
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-xl pointer-events-auto"
            >
              <div className="glass-card rounded-[2rem] shadow-glow border-white/5 overflow-hidden mx-4 relative group">
                {/* Decorative glow element */}
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[60px] rounded-full pointer-events-none group-hover:bg-primary/30 transition-all duration-700" />

                {/* Header */}
                <div className="relative p-8 pb-0">
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="text-center mb-6">
                    <h2 className="font-display text-2xl font-bold mb-2">
                      {mode === "login" ? "Welcome Back" : "Create Account"}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      {mode === "login"
                        ? "Sign in to continue your journey"
                        : "Start your freelancing career today"}
                    </p>
                  </div>

                  {/* Tabs */}
                  <div className="flex bg-muted rounded-lg p-1">
                    <button
                      onClick={() => setMode("login")}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${mode === "login"
                        ? "bg-card shadow-sm text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      Log In
                    </button>
                    <button
                      onClick={() => setMode("signup")}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${mode === "signup"
                        ? "bg-card shadow-sm text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      Sign Up
                    </button>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <AnimatePresence mode="wait">
                    {mode === "signup" && (
                      <motion.div
                        key="name"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                          Full Name
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="name"
                            type="text"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="pl-10"
                            required
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="password" className="text-sm font-medium mb-2 block">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="pl-10 pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {mode === "login" && (
                    <div className="text-right">
                      <a href="#" className="text-sm text-primary hover:underline">
                        Forgot password?
                      </a>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {mode === "login" ? "Signing in..." : "Creating account..."}
                      </>
                    ) : (
                      <>
                        {mode === "login" ? "Sign In" : "Create Account"}
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </Button>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-11"
                      onClick={() => handleOAuthLogin("google")}
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Continue with Google
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-11"
                      onClick={() => handleOAuthLogin("apple")}
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.05 20.28c-.98 1.41-2.02 2.82-3.6 2.82-1.55 0-2.05-.94-3.83-.94-1.78 0-2.34.91-3.8.97-1.55.06-2.73-1.52-3.72-2.94-2.02-2.91-3.56-8.23-1.49-11.82 1.03-1.78 2.86-2.91 4.86-2.94 1.52-.03 2.95 1.02 3.88 1.02.93 0 2.66-1.26 4.46-1.07.75.03 2.86.27 4.21 2.24-.11.06-2.52 1.47-2.49 4.39.03 3.51 3.06 4.67 3.12 4.7-.03.09-.49 1.68-1.6 3.57zM14.1 3.28c.81-1 1.35-2.39 1.2-3.28-.78.03-2.25.52-3.15 1.58-.81.93-1.41 2.33-1.23 3.18.87.06 2.25-.52 3.18-1.48z" />
                      </svg>
                      Continue with Apple
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-11"
                      onClick={() => handleOAuthLogin("microsoft")}
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 23 23">
                        <path fill="#f3f3f3" d="M0 0h11.4v11.4H0z" />
                        <path fill="#f3f3f3" d="M12.6 0H24v11.4H12.6z" />
                        <path fill="#f3f3f3" d="M0 12.6h11.4V24H0z" />
                        <path fill="#f3f3f3" d="M12.6 12.6H24V24H12.6z" />
                      </svg>
                      Continue with Microsoft
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

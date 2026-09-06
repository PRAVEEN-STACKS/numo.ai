import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Mail, Lock, User, Github, Chrome } from "lucide-react";
import numoLogo from "@/assets/numo-logo.png";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a1118] text-white flex flex-col relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px] animate-pulse" />
      </div>

      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="relative z-10 p-6"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </Link>
      </motion.div>

      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          {/* Logo & Header */}
          <div className="text-center mb-10">
            <motion.img
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              src={numoLogo}
              alt="Numo"
              className="w-20 h-20 mx-auto mb-6 drop-shadow-glow"
            />
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-black mb-2 tracking-tight"
            >
              {isLogin ? "Welcome Back" : "Join Numo"}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground"
            >
              {isLogin ? "Enter your credentials to continue" : "Start your professional journey today"}
            </motion.p>
          </div>

          {/* Auth Card */}
          <div className="glass-card-ios p-8 rounded-[32px] shadow-2xl space-y-6">
            {/* Segmented Control (Tabs) */}
            <div className="flex p-1 bg-white/5 rounded-2xl relative">
              <motion.div
                className="absolute inset-y-1 bg-white/10 rounded-xl shadow-sm w-[calc(50%-4px)]"
                animate={{ x: isLogin ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button
                onClick={() => setIsLogin(true)}
                className={`relative z-10 flex-1 py-2 text-sm font-semibold transition-colors ${isLogin ? "text-white" : "text-muted-foreground"}`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`relative z-10 flex-1 py-2 text-sm font-semibold transition-colors ${!isLogin ? "text-white" : "text-muted-foreground"}`}
              >
                Sign Up
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? "login" : "signup"}
                initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {!isLogin && (
                  <div className="space-y-2">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        placeholder="Full Name"
                        className="pl-10 h-12 bg-white/5 border-white/10 rounded-xl focus:ring-primary"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Email address"
                      className="pl-10 h-12 bg-white/5 border-white/10 rounded-xl focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="Password"
                      className="pl-10 h-12 bg-white/5 border-white/10 rounded-xl focus:ring-primary"
                    />
                  </div>
                </div>

                <Button
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-secondary font-bold text-lg shadow-glow hover:shadow-primary/40 transition-shadow"
                  onClick={() => navigate("/jobs")}
                >
                  {isLogin ? "Sign In" : "Create Account"}
                </Button>
              </motion.div>
            </AnimatePresence>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#1a222c] px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-12 border-white/10 bg-white/5 rounded-xl hover:bg-white/10 flex gap-2">
                <Chrome className="w-5 h-5" /> Google
              </Button>
              <Button variant="outline" className="h-12 border-white/10 bg-white/5 rounded-xl hover:bg-white/10 flex gap-2">
                <Github className="w-5 h-5" /> GitHub
              </Button>
            </div>
          </div>

          <p className="text-center mt-8 text-sm text-muted-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary font-bold hover:underline"
            >
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;

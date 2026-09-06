import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import numoLogo from "@/assets/numo-logo.png";

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // Allow exit animation to finish
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a1118]"
        >
          <div className="relative">
            {/* Background Glow */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.2, 1], opacity: [0, 0.5, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-primary blur-[100px] rounded-full"
            />
            
            {/* Logo Animation */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for "App" feel
              }}
              className="relative flex flex-col items-center gap-6"
            >
              <img 
                src={numoLogo} 
                alt="Numo Logo" 
                className="w-32 h-32 md:w-40 md:h-40 drop-shadow-[0_0_30px_rgba(20,184,166,0.5)]" 
              />
              <motion.h1
                initial={{ letterSpacing: "0.5em", opacity: 0 }}
                animate={{ letterSpacing: "0.2em", opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="text-4xl md:text-5xl font-black text-white brand-text tracking-widest"
              >
                NUMO
              </motion.h1>
              
              {/* Progress bar simulation */}
              <motion.div 
                className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-8"
              >
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="w-full h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(20,184,166,0.8)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;

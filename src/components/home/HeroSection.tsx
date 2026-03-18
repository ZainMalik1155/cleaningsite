import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-clean-room.jpg";

const FloatingIcon = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <motion.div
    className={`absolute hidden md:flex items-center justify-center w-16 h-16 glass-surface rounded-2xl ${className}`}
    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Pristine luxury living room on Edisto Island"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Floating 3D Icons */}
      <FloatingIcon className="top-[20%] left-[8%]">
        <span className="text-2xl">🧹</span>
      </FloatingIcon>
      <FloatingIcon className="top-[30%] right-[10%]">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <span className="text-2xl">🧴</span>
        </motion.div>
      </FloatingIcon>
      <FloatingIcon className="bottom-[25%] left-[15%]">
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <span className="text-2xl">🪣</span>
        </motion.div>
      </FloatingIcon>
      <FloatingIcon className="bottom-[30%] right-[8%]">
        <Sparkles className="text-primary" size={28} />
      </FloatingIcon>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="font-mono-label text-primary">
            Edisto Island's Premier Cleaning Service
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-foreground mb-6"
        >
          The Art of the{" "}
          <span className="text-primary italic">Pristine</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.4 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Professional residential and commercial cleaning with over 20 years of
          trusted experience. Where precision meets perfection.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/booking" className="btn-primary animate-pulse-glow">
            Request a Consultation
          </Link>
          <Link to="/contact" className="btn-outline-luxury">
            Get Free Quote
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-primary" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;

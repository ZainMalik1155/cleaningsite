import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Shield, Award, Heart, Users } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const stats = [
  { icon: Award, label: "Years Experience", value: 20, suffix: "+" },
  { icon: Shield, label: "Certified Pros", value: 100, suffix: "%" },
  { icon: Heart, label: "Satisfaction Rate", value: 100, suffix: "%" },
  { icon: Users, label: "Spaces Restored", value: 2400, suffix: "+" },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / end), 16);
    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / stepTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-6xl font-light text-primary">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const TrustSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeInUp}
            className="text-center"
          >
            <stat.icon className="mx-auto mb-4 text-primary" size={32} strokeWidth={1} />
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="font-mono-label text-muted-foreground mt-2">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TrustSection;

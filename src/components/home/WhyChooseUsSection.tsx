import { motion } from "framer-motion";
import { Clock, Shield, Leaf, DollarSign, Calendar, Award } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const reasons = [
  { icon: Award, title: "20+ Years Experience", desc: "Two decades of perfecting the craft of clean." },
  { icon: Shield, title: "Trusted Locally", desc: "Relied upon by Edisto Island's finest homeowners." },
  { icon: Clock, title: "Professional Equipment", desc: "Commercial-grade tools for superior results." },
  { icon: Leaf, title: "Pet Safe Products", desc: "Non-toxic, eco-certified cleaning solutions." },
  { icon: Calendar, title: "Flexible Scheduling", desc: "Appointment-based service at your convenience." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Premium quality without the premium markup." },
];

const WhyChooseUsSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="font-mono-label text-primary mb-4 block">Why Edislo</span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
            Crafted With Purpose
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((r) => (
            <motion.div key={r.title} variants={fadeInUp} className="glass-card p-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <r.icon className="text-primary" size={28} strokeWidth={1.2} />
              </div>
              <h3 className="font-display text-xl font-light text-foreground mb-2">{r.title}</h3>
              <p className="text-muted-foreground text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;

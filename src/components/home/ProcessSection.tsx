import { motion } from "framer-motion";
import { MessageSquare, CalendarCheck, SprayCan, PartyPopper } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const steps = [
  { icon: MessageSquare, title: "Request a Quote", desc: "Share your needs and we'll craft a personalized plan." },
  { icon: CalendarCheck, title: "Schedule", desc: "Choose a date and time that works for your lifestyle." },
  { icon: SprayCan, title: "Professional Cleaning", desc: "Our certified team restores your space to perfection." },
  { icon: PartyPopper, title: "Enjoy Your Space", desc: "Walk into a home that feels brand new again." },
];

const ProcessSection = () => {
  return (
    <section className="section-padding bg-accent text-accent-foreground">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="font-mono-label text-primary mb-4 block">How It Works</span>
          <h2 className="font-display text-4xl md:text-6xl font-light">
            Four Steps to Pristine
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {steps.map((step, i) => (
            <motion.div key={step.title} variants={fadeInUp} className="text-center relative">
              <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mx-auto mb-6">
                <step.icon className="text-primary" size={28} strokeWidth={1.2} />
              </div>
              <span className="font-mono-label text-primary/50 mb-2 block">
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl font-light mb-2">{step.title}</h3>
              <p className="text-accent-foreground/60 text-sm">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-primary/20" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;

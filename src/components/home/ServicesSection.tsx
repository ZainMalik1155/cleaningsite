import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Home, Building2, Sparkles, Truck, Wrench, HeartHandshake, TreePine } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const services = [
  { icon: Home, title: "Residential Cleaning", desc: "Curated home environments with meticulous attention to every surface and corner.", slug: "residential" },
  { icon: Building2, title: "Commercial Cleaning", desc: "Professional workspace restoration for offices, retail, and hospitality venues.", slug: "commercial" },
  { icon: Sparkles, title: "Deep Cleaning", desc: "Comprehensive purification reaching every hidden space and neglected surface.", slug: "deep-cleaning" },
  { icon: Truck, title: "Move-in / Move-out", desc: "Pristine transitions for your next chapter. Every room reset to perfection.", slug: "move-in-out" },
  { icon: Wrench, title: "Janitorial Services", desc: "Ongoing maintenance programs tailored to your facility's unique requirements.", slug: "janitorial" },
  { icon: HeartHandshake, title: "Maid Services", desc: "Personalized recurring cleaning crafted around your lifestyle and schedule.", slug: "maid-services" },
  { icon: TreePine, title: "Yard Debris Removal", desc: "Exterior restoration removing storm debris, leaves, and organic waste.", slug: "yard-debris" },
];

const ServicesSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="font-mono-label text-primary mb-4 block">Our Services</span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
            Precision in Every Detail
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.slug} variants={fadeInUp}>
              <Link
                to={`/services#${service.slug}`}
                className="glass-card block p-8 group cursor-pointer h-full"
              >
                <service.icon
                  className="text-primary mb-6 transition-transform duration-500 group-hover:scale-110"
                  size={36}
                  strokeWidth={1}
                />
                <h3 className="font-display text-2xl font-light text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn More <ArrowRight size={16} />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

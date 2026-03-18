import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Home, Building2, Sparkles, Truck, Wrench, HeartHandshake, TreePine, Check } from "lucide-react";

const services = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Cleaning",
    desc: "Our signature home cleaning service transforms your living spaces with meticulous attention to every surface, corner, and hidden area.",
    benefits: ["Customized cleaning plans", "Eco-friendly products", "Trained professionals", "Flexible scheduling"],
    price: "Starting at $120",
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Cleaning",
    desc: "Professional workspace restoration for offices, retail spaces, and hospitality venues. Maintain a pristine business environment.",
    benefits: ["After-hours availability", "Industry compliance", "Regular maintenance plans", "Emergency response"],
    price: "Custom quotes",
  },
  {
    id: "deep-cleaning",
    icon: Sparkles,
    title: "Deep Cleaning",
    desc: "Comprehensive purification reaching behind appliances, inside cabinets, and every neglected surface for a total refresh.",
    benefits: ["Top-to-bottom coverage", "HEPA filtration", "Sanitization included", "Move-ready results"],
    price: "Starting at $200",
  },
  {
    id: "move-in-out",
    icon: Truck,
    title: "Move-in / Move-out Cleaning",
    desc: "Ensure a spotless transition. We prepare properties for new occupants or help you leave with your full deposit.",
    benefits: ["Deposit-back guarantee", "Checklist provided", "Same-day available", "Real estate approved"],
    price: "Starting at $250",
  },
  {
    id: "janitorial",
    icon: Wrench,
    title: "Janitorial Services",
    desc: "Ongoing maintenance programs tailored to your facility's requirements with consistent, reliable service.",
    benefits: ["Daily/weekly plans", "Trained janitorial staff", "Supply management", "Quality inspections"],
    price: "Monthly contracts",
  },
  {
    id: "maid-services",
    icon: HeartHandshake,
    title: "Maid Services",
    desc: "Personalized recurring cleaning crafted around your lifestyle, schedule, and specific preferences.",
    benefits: ["Dedicated team assigned", "Personalized checklists", "Key holder service", "Priority scheduling"],
    price: "Starting at $100",
  },
  {
    id: "yard-debris",
    icon: TreePine,
    title: "Yard Debris Removal",
    desc: "Complete exterior restoration including storm debris, leaf removal, organic waste, and outdoor surface cleaning.",
    benefits: ["Storm cleanup", "Leaf & branch removal", "Pressure washing add-on", "Seasonal programs"],
    price: "Starting at $150",
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-6xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
              <span className="font-mono-label text-primary mb-4 block">Our Services</span>
              <h1 className="font-display text-5xl md:text-7xl font-light text-foreground mb-6">
                Precision Cleaning Solutions
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every service is tailored to your specific needs, delivered with 20+ years of expertise.
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-12">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  id={s.id}
                  variants={fadeInUp}
                  className={`glass-card p-8 md:p-12 flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
                >
                  <div className="flex-1">
                    <s.icon className="text-primary mb-4" size={40} strokeWidth={1} />
                    <h2 className="font-display text-3xl font-light text-foreground mb-4">{s.title}</h2>
                    <p className="text-muted-foreground mb-6">{s.desc}</p>
                    <ul className="space-y-2 mb-6">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check size={16} className="text-primary shrink-0" /> {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-4">
                      <span className="font-mono-label text-primary">{s.price}</span>
                      <Link to="/booking" className="btn-primary text-sm">
                        Book Service
                      </Link>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                      <s.icon className="text-primary" size={56} strokeWidth={0.8} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;

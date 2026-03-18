import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import portfolioBeach from "@/assets/portfolio-beach-house.jpg";
import portfolioTown from "@/assets/portfolio-townhouse.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioYard from "@/assets/portfolio-yard.jpg";
import heroImg from "@/assets/hero-clean-room.jpg";

const projects = [
  { img: portfolioBeach, title: "Beach House Restoration", category: "Deep Clean", desc: "Complete restoration of a luxury beach property before summer rental season." },
  { img: portfolioTown, title: "Townhouse Deep Clean", category: "Residential", desc: "Top-to-bottom deep cleaning of a 3-bedroom townhouse." },
  { img: portfolioKitchen, title: "Kitchen Transformation", category: "Deep Clean", desc: "Commercial kitchen brought back to health-code perfection." },
  { img: portfolioYard, title: "Yard Debris Removal", category: "Exterior", desc: "Post-storm debris cleanup and lawn restoration." },
  { img: heroImg, title: "Luxury Home Maintenance", category: "Residential", desc: "Ongoing weekly maintenance for a waterfront estate." },
];

const PortfolioPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
              <span className="font-mono-label text-primary mb-4 block">Our Work</span>
              <h1 className="font-display text-5xl md:text-7xl font-light text-foreground">Portfolio</h1>
            </motion.div>

            <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <motion.div key={p.title} variants={fadeInUp} className="group glass-card overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <span className="font-mono-label text-primary">{p.category}</span>
                    <h3 className="font-display text-xl text-foreground mt-2 mb-2">{p.title}</h3>
                    <p className="text-muted-foreground text-sm">{p.desc}</p>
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

export default PortfolioPage;

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import portfolioBeach from "@/assets/portfolio-beach-house.jpg";
import portfolioTown from "@/assets/portfolio-townhouse.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioYard from "@/assets/portfolio-yard.jpg";

const projects = [
  { img: portfolioBeach, title: "Beach House Restoration", category: "Deep Clean" },
  { img: portfolioTown, title: "Townhouse Deep Clean", category: "Residential" },
  { img: portfolioKitchen, title: "Kitchen Transformation", category: "Deep Clean" },
  { img: portfolioYard, title: "Yard Debris Removal", category: "Exterior" },
];

const PortfolioSection = () => {
  return (
    <section className="section-padding bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
        >
          <div>
            <span className="font-mono-label text-primary mb-4 block">Portfolio</span>
            <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
              Recent Projects
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="flex items-center gap-2 text-primary hover:gap-4 transition-all mt-4 md:mt-0"
          >
            View All <ArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {projects.map((p) => (
            <motion.div key={p.title} variants={fadeInUp}>
              <Link to="/portfolio" className="group block relative rounded-xl overflow-hidden aspect-[4/3]">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-mono-label text-primary">{p.category}</span>
                  <h3 className="font-display text-2xl text-background mt-1">{p.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;

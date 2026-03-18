import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const CTASection = () => {
  return (
    <section className="section-padding">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="max-w-5xl mx-auto glass-card p-12 md:p-20 text-center relative overflow-hidden"
      >
        {/* Decorative gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/20 pointer-events-none" />

        <div className="relative z-10">
          <span className="font-mono-label text-primary mb-4 block">
            Ready to Transform Your Space?
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground mb-6">
            Book Your Cleaning Today
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Experience the Edislo difference. Schedule your consultation and
            let us restore your space to architectural clarity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="btn-primary">
              Schedule Now <ArrowRight className="ml-2 inline" size={18} />
            </Link>
            <a href="tel:+18431234567" className="btn-outline-luxury">
              <Phone className="mr-2 inline" size={18} /> Call Us
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;

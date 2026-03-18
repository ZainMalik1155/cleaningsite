import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const Footer = () => {
  return (
    <footer className="bg-accent text-accent-foreground section-padding">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-light mb-4">
              Edislo Cleaning
            </h3>
            <p className="text-accent-foreground/70 max-w-md mb-6">
              Edisto Island's premier cleaning concierge. Over 20 years of
              restoring spaces to their architectural best.
            </p>
            <div className="flex gap-4">
              <span className="font-mono-label text-accent-foreground/50">
                Women Owned & Operated
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-mono-label text-accent-foreground/50 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "Residential",
                "Commercial",
                "Deep Cleaning",
                "Move-in/out",
                "Janitorial",
                "Yard Debris",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-accent-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-label text-accent-foreground/50 mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { name: "About", path: "/about" },
                { name: "Portfolio", path: "/portfolio" },
                { name: "Reviews", path: "/reviews" },
                { name: "Blog", path: "/blog" },
                { name: "FAQ", path: "/faq" },
                { name: "Contact", path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-accent-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-accent-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-accent-foreground/50 text-sm">
            © {new Date().getFullYear()} Edislo Cleaning LLC. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <span className="font-mono-label text-accent-foreground/40">
              Edisto Island, SC
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;

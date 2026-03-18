import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp } from "@/lib/animations";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "How much does cleaning cost?", a: "Pricing varies based on property size, service type, and frequency. Residential cleaning starts at $120, deep cleaning at $200, and move-out cleaning at $250. Contact us for a free, personalized quote." },
  { q: "Do you bring cleaning supplies?", a: "Yes! We arrive fully equipped with premium, eco-certified solutions and HEPA-filtration technology. No need to prepare anything on your end." },
  { q: "Are your products pet safe?", a: "Absolutely. We exclusively use non-toxic, pet-safe, and eco-friendly cleaning products that are gentle on your family, pets, and the environment." },
  { q: "Do you offer recurring cleaning?", a: "Yes, we offer weekly, bi-weekly, and monthly maintenance programs. Recurring clients enjoy priority scheduling and preferential rates." },
  { q: "What areas do you serve?", a: "We proudly serve Edisto Island, South Carolina and surrounding communities. Contact us to confirm coverage for your specific location." },
  { q: "What payment methods do you accept?", a: "We accept Zelle, Venmo, PayPal, Cash App, and cash for your convenience. Payment is due upon completion of service." },
  { q: "How far in advance should I book?", a: "We recommend booking at least 48 hours in advance for regular cleaning and 1 week for deep cleaning or move-out services. Same-day service may be available for urgent requests." },
  { q: "Do I need to be home during cleaning?", a: "No, many of our clients provide a key or access code. We are fully insured and bonded for your peace of mind." },
  { q: "What if I'm not satisfied with the cleaning?", a: "Your satisfaction is guaranteed. If you're not 100% happy with our service, we'll return within 24 hours to address any concerns at no additional cost." },
  { q: "Are you insured and bonded?", a: "Yes, Edislo Cleaning LLC is fully insured and bonded. Your property and belongings are protected." },
];

const FAQPage = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-3xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
              <span className="font-mono-label text-primary mb-4 block">FAQ</span>
              <h1 className="font-display text-5xl md:text-7xl font-light text-foreground">
                Frequently Asked Questions
              </h1>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full glass-card p-6 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-lg text-foreground">{faq.q}</span>
                    {open === i ? <Minus className="text-primary shrink-0" size={20} /> : <Plus className="text-primary shrink-0" size={20} />}
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 py-4 text-muted-foreground text-sm leading-relaxed">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQPage;

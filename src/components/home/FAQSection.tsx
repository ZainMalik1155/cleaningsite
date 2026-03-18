import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const faqs = [
  {
    q: "How much does cleaning cost?",
    a: "Pricing varies based on property size, service type, and frequency. Contact us for a free, personalized quote tailored to your needs.",
  },
  {
    q: "Do you bring cleaning supplies?",
    a: "We arrive fully equipped with premium, eco-certified solutions and HEPA-filtration technology. No need to prepare anything.",
  },
  {
    q: "Are your products pet safe?",
    a: "Absolutely. We exclusively use non-toxic, pet-safe, and eco-friendly cleaning products that are gentle on your family and the environment.",
  },
  {
    q: "Do you offer recurring cleaning?",
    a: "Yes, we offer weekly, bi-weekly, and monthly maintenance programs. Recurring clients enjoy priority scheduling and preferential rates.",
  },
  {
    q: "What areas do you serve?",
    a: "We proudly serve Edisto Island, South Carolina and surrounding communities. Contact us to confirm coverage for your location.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Zelle, Venmo, PayPal, Cash App, and cash for your convenience.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <span className="font-mono-label text-primary mb-4 block">FAQ</span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
            Common Questions
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={fadeInUp} layout>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full glass-card p-6 text-left flex items-center justify-between gap-4 hover:shadow-lg"
              >
                <span className="font-display text-lg text-foreground">
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus className="text-primary shrink-0" size={20} />
                ) : (
                  <Plus className="text-primary shrink-0" size={20} />
                )}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 text-muted-foreground text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;

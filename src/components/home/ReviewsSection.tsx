import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const reviews = [
  {
    name: "Paul S.",
    text: "Great communication, easy to work with, on time and locked up after. House looks new!",
    rating: 5,
  },
  {
    name: "Peter R.",
    text: "Fantastic job. Showed up on time and did more than expected. Highly recommended.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    text: "Edislo transformed our beach house before guests arrived. Impeccable attention to detail.",
    rating: 5,
  },
  {
    name: "James W.",
    text: "After 3 years of trying different services, Edislo is the only one we trust. Consistently excellent.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((c) => (c + 1) % reviews.length);

  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <span className="font-mono-label text-primary mb-4 block">Testimonials</span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
            Words of Trust
          </h2>
        </motion.div>

        <div className="relative glass-card p-12 md:p-16 text-center min-h-[280px] flex flex-col items-center justify-center">
          <Quote className="text-primary/20 mb-6" size={48} />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} className="text-primary fill-primary" size={18} />
                ))}
              </div>
              <p className="font-display text-2xl md:text-3xl font-light text-foreground mb-6 italic">
                "{reviews[current].text}"
              </p>
              <p className="font-mono-label text-muted-foreground">
                — {reviews[current].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/10 transition-colors"
            >
              <ChevronLeft size={18} className="text-primary" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/10 transition-colors"
            >
              <ChevronRight size={18} className="text-primary" />
            </button>
          </div>

          <div className="flex gap-2 mt-4">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary w-6" : "bg-primary/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

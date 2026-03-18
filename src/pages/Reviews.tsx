import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Paul S.", text: "Great communication, easy to work with, on time and locked up after. House looks new!", rating: 5 },
  { name: "Peter R.", text: "Fantastic job. Showed up on time and did more than expected. Highly recommended.", rating: 5 },
  { name: "Sarah M.", text: "Edislo transformed our beach house before guests arrived. Impeccable attention to detail.", rating: 5 },
  { name: "James W.", text: "After 3 years of trying different services, Edislo is the only one we trust. Consistently excellent.", rating: 5 },
  { name: "Lisa K.", text: "The deep cleaning exceeded all expectations. Every corner was spotless. Will book again!", rating: 5 },
  { name: "Michael D.", text: "Professional, thorough, and reliable. Our office has never looked better.", rating: 5 },
];

const ReviewsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-6xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
              <span className="font-mono-label text-primary mb-4 block">Testimonials</span>
              <h1 className="font-display text-5xl md:text-7xl font-light text-foreground">Client Reviews</h1>
            </motion.div>

            <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((r) => (
                <motion.div key={r.name} variants={fadeInUp} className="glass-card p-8">
                  <Quote className="text-primary/20 mb-4" size={32} />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="text-primary fill-primary" size={16} />
                    ))}
                  </div>
                  <p className="font-display text-xl font-light text-foreground mb-4 italic">"{r.text}"</p>
                  <p className="font-mono-label text-muted-foreground">— {r.name}</p>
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

export default ReviewsPage;

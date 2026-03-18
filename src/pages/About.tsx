import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Heart, Shield, Award, Users } from "lucide-react";
import ownerImg from "@/assets/owner-tamara.jpg";

const values = [
  { icon: Heart, title: "Care", desc: "We treat every home as if it were our own." },
  { icon: Shield, title: "Trust", desc: "Background-checked, certified professionals." },
  { icon: Award, title: "Excellence", desc: "20+ years of perfecting our craft." },
  { icon: Users, title: "Community", desc: "Proudly serving our Edisto Island neighbors." },
];

const timeline = [
  { year: "2004", event: "Founded by Tamara T. with a vision for premium cleaning." },
  { year: "2010", event: "Expanded to commercial cleaning services." },
  { year: "2015", event: "Reached 1,000+ satisfied clients milestone." },
  { year: "2020", event: "Introduced eco-friendly, pet-safe product line." },
  { year: "2024", event: "Celebrating 20 years of trusted service." },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-6xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
              <span className="font-mono-label text-primary mb-4 block">Our Story</span>
              <h1 className="font-display text-5xl md:text-7xl font-light text-foreground">
                About Edislo Cleaning
              </h1>
            </motion.div>

            {/* Owner Section */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="glass-card p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center mb-16"
            >
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shrink-0">
                <img src={ownerImg} alt="Tamara T., Owner of Edislo Cleaning" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-mono-label text-primary mb-2 block">Founder & Owner</span>
                <h2 className="font-display text-3xl font-light text-foreground mb-4">Tamara T.</h2>
                <p className="text-muted-foreground mb-4">
                  With over 20 years of hands-on experience in the cleaning industry, Tamara founded Edislo Cleaning LLC
                  with a simple mission: to deliver cleaning services that exceed expectations every single time.
                </p>
                <p className="text-muted-foreground">
                  As a women-owned and operated business, we bring a personal touch to every project. Our commitment to
                  using eco-friendly, pet-safe products reflects our care for your family and our beautiful Edisto Island community.
                </p>
              </div>
            </motion.div>

            {/* Values */}
            <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {values.map((v) => (
                <motion.div key={v.title} variants={fadeInUp} className="glass-card p-6 text-center">
                  <v.icon className="text-primary mx-auto mb-4" size={32} strokeWidth={1} />
                  <h3 className="font-display text-xl text-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm">{v.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Timeline */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="mb-8">
              <h2 className="font-display text-3xl text-foreground text-center mb-12">Our Journey</h2>
              <div className="relative">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 -translate-x-1/2 hidden md:block" />
                <div className="space-y-8">
                  {timeline.map((t, i) => (
                    <motion.div
                      key={t.year}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className={`flex items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:text-${i % 2 === 0 ? "right" : "left"}`}
                    >
                      <div className="flex-1">
                        <span className="font-mono-label text-primary">{t.year}</span>
                        <p className="text-muted-foreground">{t.event}</p>
                      </div>
                      <div className="w-4 h-4 rounded-full bg-primary shrink-0 hidden md:block" />
                      <div className="flex-1 hidden md:block" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;

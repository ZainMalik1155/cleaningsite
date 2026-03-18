import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp } from "@/lib/animations";
import { Send, MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-6xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
              <span className="font-mono-label text-primary mb-4 block">Get in Touch</span>
              <h1 className="font-display text-5xl md:text-7xl font-light text-foreground">Contact Us</h1>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div initial="initial" animate="animate" variants={fadeInUp}>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="font-mono-label text-muted-foreground mb-2 block">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="font-mono-label text-muted-foreground mb-2 block">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20"
                      maxLength={255}
                    />
                  </div>
                  <div>
                    <label className="font-mono-label text-muted-foreground mb-2 block">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="font-mono-label text-muted-foreground mb-2 block">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                      maxLength={1000}
                    />
                  </div>
                  <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-50">
                    {sending ? "Sending..." : "Send Message"} <Send className="ml-2 inline" size={18} />
                  </button>
                </form>
              </motion.div>

              <motion.div initial="initial" animate="animate" variants={fadeInUp} className="space-y-8">
                <div className="glass-card p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <MapPin className="text-primary" size={24} />
                    <div>
                      <h3 className="font-display text-xl text-foreground">Service Area</h3>
                      <p className="text-muted-foreground text-sm">Edisto Island, South Carolina</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <Phone className="text-primary" size={24} />
                    <div>
                      <h3 className="font-display text-xl text-foreground">Phone</h3>
                      <a href="tel:+18431234567" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                        (843) 123-4567
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="text-primary" size={24} />
                    <div>
                      <h3 className="font-display text-xl text-foreground">Email</h3>
                      <a href="mailto:info@edislocleaning.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                        info@edislocleaning.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-8">
                  <h3 className="font-display text-xl text-foreground mb-4">Payment Methods</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {["Zelle", "Venmo", "PayPal", "Cash App"].map((m) => (
                      <div key={m} className="text-center py-3 rounded-lg bg-secondary/50 text-muted-foreground text-sm font-medium">
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;

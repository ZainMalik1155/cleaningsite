import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp } from "@/lib/animations";
import { Home, Building2, Sparkles, ArrowRight, ArrowLeft, Calendar, Check } from "lucide-react";
import { toast } from "sonner";

const serviceTypes = [
  { icon: Home, label: "Residential", value: "residential" },
  { icon: Building2, label: "Commercial", value: "commercial" },
  { icon: Sparkles, label: "Beach House", value: "beach-house" },
];

const cleaningDepths = [
  { label: "Maintenance Clean", value: "maintenance", desc: "Regular upkeep cleaning" },
  { label: "Deep Clean", value: "deep", desc: "Comprehensive top-to-bottom" },
  { label: "Move-out Clean", value: "move-out", desc: "Full property restoration" },
];

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    sanctuary: "",
    depth: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    notes: "",
  });
  const [sending, setSending] = useState(false);

  const canProceed = () => {
    if (step === 1) return !!form.sanctuary;
    if (step === 2) return !!form.depth;
    if (step === 3) return !!form.date && !!form.time;
    if (step === 4) return !!form.name && !!form.email && !!form.phone && !!form.address;
    return false;
  };

  const handleSubmit = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setStep(5);
      toast.success("Booking request submitted successfully!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <section className="section-padding">
          <div className="max-w-2xl mx-auto">
            <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-12">
              <span className="font-mono-label text-primary mb-4 block">The Concierge</span>
              <h1 className="font-display text-5xl md:text-6xl font-light text-foreground">
                Book Your Cleaning
              </h1>
            </motion.div>

            {/* Progress */}
            {step < 5 && (
              <div className="flex items-center justify-center gap-2 mb-12">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className={`h-1 rounded-full transition-all duration-500 ${s <= step ? "bg-primary w-12" : "bg-primary/20 w-8"}`} />
                ))}
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-card p-8 md:p-12">
                  <h2 className="font-display text-2xl text-foreground mb-2">Select your sanctuary</h2>
                  <p className="text-muted-foreground text-sm mb-8">What type of space are we transforming?</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {serviceTypes.map((t) => (
                      <button
                        key={t.value}
                        onClick={() => setForm({ ...form, sanctuary: t.value })}
                        className={`p-6 rounded-xl border-2 transition-all duration-300 text-center ${form.sanctuary === t.value ? "border-primary bg-primary/5" : "border-transparent bg-secondary/30 hover:border-primary/30"}`}
                      >
                        <t.icon className={`mx-auto mb-3 ${form.sanctuary === t.value ? "text-primary" : "text-muted-foreground"}`} size={32} strokeWidth={1} />
                        <span className="text-foreground font-medium">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-card p-8 md:p-12">
                  <h2 className="font-display text-2xl text-foreground mb-2">Define the depth</h2>
                  <p className="text-muted-foreground text-sm mb-8">How thorough should we be?</p>
                  <div className="space-y-4">
                    {cleaningDepths.map((d) => (
                      <button
                        key={d.value}
                        onClick={() => setForm({ ...form, depth: d.value })}
                        className={`w-full p-6 rounded-xl border-2 text-left transition-all duration-300 ${form.depth === d.value ? "border-primary bg-primary/5" : "border-transparent bg-secondary/30 hover:border-primary/30"}`}
                      >
                        <span className="text-foreground font-medium block">{d.label}</span>
                        <span className="text-muted-foreground text-sm">{d.desc}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-card p-8 md:p-12">
                  <h2 className="font-display text-2xl text-foreground mb-2">Choose your date</h2>
                  <p className="text-muted-foreground text-sm mb-8">When would you like us to arrive?</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono-label text-muted-foreground mb-2 block">Date *</label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label className="font-mono-label text-muted-foreground mb-2 block">Time *</label>
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="step4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-card p-8 md:p-12">
                  <h2 className="font-display text-2xl text-foreground mb-2">Your details</h2>
                  <p className="text-muted-foreground text-sm mb-8">How can we reach you?</p>
                  <div className="space-y-4">
                    {[
                      { label: "Name *", key: "name" as const, type: "text" },
                      { label: "Email *", key: "email" as const, type: "email" },
                      { label: "Phone *", key: "phone" as const, type: "tel" },
                      { label: "Address *", key: "address" as const, type: "text" },
                    ].map((f) => (
                      <div key={f.key}>
                        <label className="font-mono-label text-muted-foreground mb-2 block">{f.label}</label>
                        <input
                          type={f.type}
                          value={form[f.key]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20"
                          maxLength={200}
                        />
                      </div>
                    ))}
                    <div>
                      <label className="font-mono-label text-muted-foreground mb-2 block">Notes</label>
                      <textarea
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        rows={3}
                        className="w-full glass-card px-4 py-3 text-foreground bg-transparent outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                        maxLength={500}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div key="step5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Check className="text-primary" size={40} />
                  </div>
                  <h2 className="font-display text-3xl text-foreground mb-4">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-8">
                    Thank you, {form.name}! We'll confirm your appointment within 24 hours.
                  </p>
                  <a href="/" className="btn-primary">Return Home</a>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            {step < 5 && (
              <div className="flex justify-between mt-8">
                {step > 1 ? (
                  <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft size={18} /> Back
                  </button>
                ) : <div />}
                {step < 4 ? (
                  <button
                    onClick={() => canProceed() && setStep(step + 1)}
                    disabled={!canProceed()}
                    className="btn-primary disabled:opacity-30"
                  >
                    Continue <ArrowRight className="ml-2 inline" size={18} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!canProceed() || sending}
                    className="btn-primary disabled:opacity-30"
                  >
                    {sending ? "Submitting..." : "Submit Booking"} <ArrowRight className="ml-2 inline" size={18} />
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BookingPage;

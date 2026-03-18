import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { fadeInUp } from "@/lib/animations";
import beforeImg from "@/assets/before-cleaning.jpg";
import afterImg from "@/assets/after-cleaning.jpg";
import { Sparkles } from "lucide-react";

const BeforeAfterSection = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) handleMove(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <section className="section-padding bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <span className="font-mono-label text-primary mb-4 block">Transformations</span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
            Before & After
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative rounded-xl overflow-hidden cursor-col-resize select-none aspect-[16/10]"
        >
          {/* After image (full) */}
          <img src={afterImg} alt="After professional cleaning" className="absolute inset-0 w-full h-full object-cover" />

          {/* Before image (clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img src={beforeImg} alt="Before cleaning" className="w-full h-full object-cover" />
          </div>

          {/* Slider handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-primary/80 backdrop-blur-sm"
            style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 glass-surface rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="text-primary" size={20} />
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 font-mono-label text-foreground bg-background/80 backdrop-blur px-3 py-1 rounded-full">
            Before
          </div>
          <div className="absolute top-4 right-4 font-mono-label text-foreground bg-background/80 backdrop-blur px-3 py-1 rounded-full">
            After
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;

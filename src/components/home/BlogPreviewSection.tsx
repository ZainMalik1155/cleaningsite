import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import blogHeader from "@/assets/blog-header.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioTown from "@/assets/portfolio-townhouse.jpg";

const posts = [
  {
    img: blogHeader,
    title: "How Often Should You Deep Clean Your Home",
    excerpt: "Discover the optimal cleaning frequency for maintaining a pristine living environment.",
    date: "Mar 10, 2026",
    slug: "deep-clean-frequency",
  },
  {
    img: portfolioKitchen,
    title: "Benefits of Professional Cleaning",
    excerpt: "Why investing in professional cleaning services pays dividends for your health and home value.",
    date: "Mar 5, 2026",
    slug: "benefits-professional-cleaning",
  },
  {
    img: portfolioTown,
    title: "Moving Out Cleaning Checklist",
    excerpt: "The definitive guide to ensuring your deposit return with our comprehensive checklist.",
    date: "Feb 28, 2026",
    slug: "move-out-checklist",
  },
];

const BlogPreviewSection = () => {
  return (
    <section className="section-padding bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
        >
          <div>
            <span className="font-mono-label text-primary mb-4 block">Journal</span>
            <h2 className="font-display text-4xl md:text-6xl font-light text-foreground">
              Insights & Tips
            </h2>
          </div>
          <Link
            to="/blog"
            className="flex items-center gap-2 text-primary hover:gap-4 transition-all mt-4 md:mt-0"
          >
            View All <ArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {posts.map((post) => (
            <motion.div key={post.slug} variants={fadeInUp}>
              <Link to={`/blog/${post.slug}`} className="group block glass-card overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono-label text-muted-foreground">{post.date}</span>
                  <h3 className="font-display text-xl font-light text-foreground mt-2 mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{post.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;

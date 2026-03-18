import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import blogHeader from "@/assets/blog-header.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioTown from "@/assets/portfolio-townhouse.jpg";
import portfolioBeach from "@/assets/portfolio-beach-house.jpg";

const posts = [
  {
    slug: "deep-clean-frequency",
    img: blogHeader,
    title: "How Often Should You Deep Clean Your Home",
    date: "Mar 10, 2026",
    excerpt: "Discover the optimal cleaning frequency for maintaining a pristine living environment.",
    content: `Most cleaning experts recommend a thorough deep cleaning every 3-6 months, depending on your household. Homes with pets, children, or high foot traffic benefit from quarterly deep cleans.\n\nKey areas to focus on include behind appliances, inside cabinets, ceiling fans, baseboards, and grout lines. Regular deep cleaning not only maintains your home's appearance but also improves indoor air quality and reduces allergens.\n\nFor Edisto Island homes, the coastal humidity makes regular deep cleaning even more important to prevent mold and mildew buildup.`,
  },
  {
    slug: "benefits-professional-cleaning",
    img: portfolioKitchen,
    title: "Benefits of Professional Cleaning",
    date: "Mar 5, 2026",
    excerpt: "Why investing in professional cleaning services pays dividends for your health and home value.",
    content: `Professional cleaning goes beyond what typical household cleaning can achieve. Here's why it's worth the investment:\n\n1. **Health Benefits**: Professional-grade equipment and HEPA filtration remove allergens, dust mites, and bacteria that regular cleaning misses.\n\n2. **Time Savings**: The average homeowner spends 6+ hours per week on cleaning. Reclaim that time for what matters most.\n\n3. **Property Value**: Regular professional cleaning maintains finishes, extends the life of surfaces, and keeps your property in peak condition.\n\n4. **Expertise**: Trained professionals know the right products and techniques for every surface type.`,
  },
  {
    slug: "move-out-checklist",
    img: portfolioTown,
    title: "Moving Out Cleaning Checklist",
    date: "Feb 28, 2026",
    excerpt: "The definitive guide to ensuring your deposit return with our comprehensive checklist.",
    content: `Moving out? Follow this comprehensive checklist to ensure you get your full deposit back:\n\n**Kitchen**: Clean inside all appliances (oven, fridge, dishwasher), wipe cabinets inside and out, degrease range hood, clean sink and fixtures.\n\n**Bathrooms**: Scrub tile and grout, clean toilet thoroughly, wipe mirrors and fixtures, remove any mildew.\n\n**All Rooms**: Dust all surfaces, clean windows and tracks, vacuum and mop floors, clean light fixtures and switches.\n\n**Exterior**: Clean patio/balcony, sweep entrance, remove all personal items.\n\nOr simply book our Move-Out Cleaning service and let the professionals handle it!`,
  },
  {
    slug: "office-cleaning-tips",
    img: portfolioBeach,
    title: "Office Cleaning Tips for a Healthier Workspace",
    date: "Feb 20, 2026",
    excerpt: "Simple strategies to maintain a clean, productive office environment between professional cleanings.",
    content: `A clean office isn't just about appearances—it directly impacts employee health, productivity, and morale.\n\n**Daily**: Wipe down shared surfaces (door handles, light switches), sanitize keyboards and phones, empty trash bins.\n\n**Weekly**: Deep clean break room, vacuum all carpeted areas, clean glass surfaces.\n\n**Monthly**: Professional carpet cleaning, HVAC filter check, organize supply closets.\n\nStudies show that employees in clean offices are 12% more productive and take fewer sick days.`,
  },
];

const BlogList = () => (
  <section className="section-padding">
    <div className="max-w-6xl mx-auto">
      <motion.div initial="initial" animate="animate" variants={fadeInUp} className="text-center mb-16">
        <span className="font-mono-label text-primary mb-4 block">Journal</span>
        <h1 className="font-display text-5xl md:text-7xl font-light text-foreground">Blog</h1>
      </motion.div>
      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <motion.div key={post.slug} variants={fadeInUp}>
            <Link to={`/blog/${post.slug}`} className="group glass-card block overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={14} className="text-primary" />
                  <span className="font-mono-label text-muted-foreground">{post.date}</span>
                </div>
                <h2 className="font-display text-2xl font-light text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-muted-foreground text-sm">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-primary text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Read More <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

const BlogPost = ({ slug }: { slug: string }) => {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <div className="section-padding text-center">Post not found.</div>;

  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto">
        <Link to="/blog" className="flex items-center gap-2 text-primary mb-8 hover:gap-4 transition-all">
          <ArrowLeft size={16} /> Back to Blog
        </Link>
        <motion.div initial="initial" animate="animate" variants={fadeInUp}>
          <img src={post.img} alt={post.title} className="w-full aspect-[16/9] object-cover rounded-xl mb-8" />
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={14} className="text-primary" />
            <span className="font-mono-label text-muted-foreground">{post.date}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-light text-foreground mb-8">{post.title}</h1>
          <div className="text-muted-foreground leading-relaxed whitespace-pre-line">{post.content}</div>
        </motion.div>
      </div>
    </section>
  );
};

const BlogPage = () => {
  const { slug } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {slug ? <BlogPost slug={slug} /> : <BlogList />}
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;

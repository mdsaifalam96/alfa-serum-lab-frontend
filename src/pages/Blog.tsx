import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Clock, Tag, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { getBlogPosts, BlogPost } from "@/services/blogService";

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getBlogPosts();
        setBlogPosts(response.data);
      } catch (error) {
        console.error('Failed to fetch blog posts:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="Health Education Blog"
        subtitle="Stay informed with the latest insights on diagnostics, wellness, and preventive healthcare."
      />

      {isLoading ? (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </section>
      ) : (
        <>
          {/* Featured Post */}
          {featuredPost && (
            <section className="py-16 bg-background">
              <div className="container mx-auto px-4">
                <motion.article
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-3xl border border-border/50 shadow-card overflow-hidden"
                >
                  <div className="grid lg:grid-cols-2">
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                          Featured
                        </span>
                        <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                          {featuredPost.category}
                        </span>
                      </div>
                      <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {featuredPost.author}
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {featuredPost.date}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {featuredPost.readTime}
                        </span>
                      </div>
                      <Button variant="default" size="lg" className="w-fit" asChild>
                        <Link to={`/blog/${featuredPost.slug}`}>
                          Read Full Article
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                    <div className="bg-gradient-hero min-h-[300px] flex items-center justify-center">
                      <div className="text-center text-primary-foreground p-8">
                        <div className="w-20 h-20 rounded-2xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                          <Tag className="w-10 h-10" />
                        </div>
                        <p className="text-lg font-heading font-semibold">{featuredPost.category}</p>
                        <p className="text-sm text-primary-foreground/70">Featured Article</p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </div>
            </section>
          )}

          {/* Blog Grid */}
          <section className="py-16 bg-secondary">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                  Latest Articles
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden group"
                  >
                    <div className="aspect-video bg-gradient-hero flex items-center justify-center">
                      <div className="w-16 h-16 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                        <Tag className="w-8 h-8 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                          {post.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{post.readTime}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-lg text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{post.date}</span>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          Read more <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Have Questions About Your Health?
            </h2>
            <p className="text-muted-foreground mb-8">
              Our experts are here to help you understand your diagnostic needs.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Schedule a Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

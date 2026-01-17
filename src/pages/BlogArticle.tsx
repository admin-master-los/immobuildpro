import { useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { articles } from '@/data/articles';

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' as const }
  }
};

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.3, ease: 'easeOut' as const }
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const }
  }
};

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const contentRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);
  const isContentInView = useInView(contentRef, { once: true, amount: 0.1 });
  const isRelatedInView = useInView(relatedRef, { once: true, amount: 0.2 });

  const article = articles.find(a => a.slug === slug);
  
  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Article non trouvé</h1>
          <p className="text-muted-foreground mb-8">L'article que vous recherchez n'existe pas.</p>
          <Button onClick={() => navigate('/blog')}>
            Retour au blog
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  // Get related articles (same category, excluding current)
  const relatedArticles = articles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  // If not enough related by category, add other articles
  if (relatedArticles.length < 3) {
    const otherArticles = articles
      .filter(a => a.id !== article.id && !relatedArticles.includes(a))
      .slice(0, 3 - relatedArticles.length);
    relatedArticles.push(...otherArticles);
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-primary">
        <div className="absolute inset-0">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/60" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={headerVariants}
            className="max-w-4xl mx-auto"
          >
            {/* Back Link */}
            <Link
              to="/blog"
              className="inline-flex items-center text-primary-foreground/70 hover:text-accent mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au blog
            </Link>

            {/* Category */}
            <span className="inline-block bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              {article.categoryLabel}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              {article.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6">
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-semibold">
                  {article.author.avatar}
                </div>
                <div>
                  <p className="font-medium text-primary-foreground">{article.author.name}</p>
                  <p className="text-sm text-primary-foreground/70">{article.author.role}</p>
                </div>
              </div>

              <div className="hidden sm:block w-px h-10 bg-primary-foreground/20" />

              {/* Date & Read Time */}
              <div className="flex items-center gap-4 text-sm text-primary-foreground/70">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>{article.readTime} de lecture</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section ref={contentRef} className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_200px] gap-12">
              {/* Main Content */}
              <motion.article
                initial="hidden"
                animate={isContentInView ? 'visible' : 'hidden'}
                variants={contentVariants}
                className="prose prose-lg max-w-none prose-headings:text-foreground prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-strong:text-foreground prose-em:text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Sidebar */}
              <motion.aside
                initial="hidden"
                animate={isContentInView ? 'visible' : 'hidden'}
                variants={contentVariants}
                className="hidden lg:block"
              >
                <div className="sticky top-32">
                  <p className="text-sm font-medium text-foreground mb-4">Partager</p>
                  <div className="flex flex-col gap-3">
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Linkedin className="w-5 h-5" />
                      <span className="text-sm">LinkedIn</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Twitter className="w-5 h-5" />
                      <span className="text-sm">Twitter</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Facebook className="w-5 h-5" />
                      <span className="text-sm">Facebook</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm">Copier le lien</span>
                    </button>
                  </div>
                </div>
              </motion.aside>
            </div>

            {/* Author Box */}
            <motion.div
              initial="hidden"
              animate={isContentInView ? 'visible' : 'hidden'}
              variants={contentVariants}
              className="mt-16 p-8 bg-secondary rounded-2xl"
            >
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl shrink-0">
                  {article.author.avatar}
                </div>
                <div>
                  <p className="font-bold text-xl text-foreground mb-1">{article.author.name}</p>
                  <p className="text-accent font-medium mb-3">{article.author.role}</p>
                  <p className="text-muted-foreground">
                    Expert passionné du secteur immobilier et de la construction, partageant régulièrement son expertise à travers nos publications.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section ref={relatedRef} className="py-16 lg:py-20 bg-secondary">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial="hidden"
              animate={isRelatedInView ? 'visible' : 'hidden'}
              variants={headerVariants}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Articles similaires
              </h2>
              <p className="text-muted-foreground">
                Continuez votre lecture avec ces articles qui pourraient vous intéresser.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={isRelatedInView ? 'visible' : 'hidden'}
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {relatedArticles.map((relatedArticle) => (
                <motion.article
                  key={relatedArticle.id}
                  variants={itemVariants}
                  className="group bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-[3/2]">
                    <img
                      src={relatedArticle.image}
                      alt={relatedArticle.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {relatedArticle.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{relatedArticle.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{relatedArticle.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {relatedArticle.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>

                    {/* Read More Link */}
                    <Link
                      to={`/blog/${relatedArticle.slug}`}
                      className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors"
                    >
                      Lire l'article
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              animate={isRelatedInView ? 'visible' : 'hidden'}
              variants={contentVariants}
              className="text-center mt-12"
            >
              <Link to="/blog">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Voir tous les articles
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogArticle;
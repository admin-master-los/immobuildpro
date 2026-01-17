import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, ArrowRight, Clock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { articles } from '@/data/articles';

const categories = [
  { id: 'all', label: 'Tous les articles' },
  { id: 'actualites', label: 'Actualités' },
  { id: 'tendances', label: 'Tendances' },
  { id: 'conseils', label: 'Conseils' },
  { id: 'projets', label: 'Projets' },
];

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' as const }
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

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = filteredArticles.filter(a => a.featured);
  const regularArticles = filteredArticles.filter(a => !a.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 to-primary" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={headerVariants}
            className="max-w-3xl"
          >
            <span className="inline-block text-accent font-medium tracking-wider uppercase text-sm mb-4">
              Blog & Actualités
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Insights & Expertise
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Restez informé des dernières tendances du secteur, découvrez nos projets récents et bénéficiez de nos conseils d'experts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section ref={sectionRef} className="py-12 bg-secondary border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={headerVariants}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          >
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background text-foreground hover:bg-primary/10'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && activeCategory === 'all' && !searchQuery && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.h2
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={headerVariants}
              className="text-2xl font-bold text-foreground mb-8"
            >
              Articles à la une
            </motion.h2>
            <motion.div
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={containerVariants}
              className="grid md:grid-cols-2 gap-8"
            >
              {featuredArticles.map((article) => (
                <motion.article
                  key={article.id}
                  variants={itemVariants}
                  className="group relative overflow-hidden rounded-2xl bg-primary"
                >
                  <div className="absolute inset-0">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover opacity-40 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                  </div>
                  <div className="relative p-8 md:p-10 flex flex-col justify-end min-h-[400px]">
                    <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-4 w-fit">
                      {article.categoryLabel}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4 group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-primary-foreground/80 mb-6 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-primary-foreground/70">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      <Link
                        to={`/blog/${article.slug}`}
                        className="inline-flex items-center text-accent font-medium hover:text-primary-foreground transition-colors"
                      >
                        Lire
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* All Articles Grid */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h2
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={headerVariants}
            className="text-2xl font-bold text-foreground mb-8"
          >
            {activeCategory === 'all' && !searchQuery ? 'Tous les articles' : `${filteredArticles.length} article${filteredArticles.length > 1 ? 's' : ''} trouvé${filteredArticles.length > 1 ? 's' : ''}`}
          </motion.h2>

          {filteredArticles.length === 0 ? (
            <motion.div
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={headerVariants}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg mb-4">
                Aucun article ne correspond à votre recherche.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
              >
                Voir tous les articles
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {(activeCategory === 'all' && !searchQuery ? regularArticles : filteredArticles).map((article) => (
                <motion.article
                  key={article.id}
                  variants={itemVariants}
                  className="group bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-[3/2]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {article.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>

                    {/* Read More Link */}
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors"
                    >
                      Lire l'article
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={headerVariants}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Restez informé
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Inscrivez-vous à notre newsletter pour recevoir nos derniers articles et actualités directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Votre adresse email"
                className="bg-background flex-1"
              />
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                S'inscrire
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
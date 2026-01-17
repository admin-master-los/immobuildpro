import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroBg from '@/assets/hero-bg.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut' as const
    }
  }
};

const statsVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
      staggerChildren: 0.1
    }
  }
};

export const HeroSection = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom py-32 lg:py-40">
        <motion.div
          className="max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-gold text-sm font-medium tracking-wider uppercase">
              Excellence depuis 1998
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6"
          >
            Construisons ensemble{' '}
            <span className="text-gradient-gold">votre avenir</span>{' '}
            immobilier
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-primary-foreground/80 leading-relaxed mb-10 max-w-2xl"
          >
            Promoteur et constructeur de référence, ImmoBuild Pro vous accompagne 
            dans tous vos projets immobiliers avec expertise, transparence et engagement.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/demander-devis">
              <Button
                variant="default"
                size="lg"
                className="btn-gold rounded-none text-base group"
              >
                Demander un devis
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/projets">
              <Button
                variant="outline"
                size="lg"
                className="btn-outline text-primary-foreground border-primary-foreground/50 rounded-none text-base"
              >
                Découvrir nos projets
              </Button>
            </Link>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            variants={statsVariants}
            className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-primary-foreground/20"
          >
            <motion.div variants={itemVariants}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">+250</p>
              <p className="text-primary-foreground/70 text-sm mt-1">Projets livrés</p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">25</p>
              <p className="text-primary-foreground/70 text-sm mt-1">Années d'expertise</p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">98%</p>
              <p className="text-primary-foreground/70 text-sm mt-1">Clients satisfaits</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-primary-foreground/60 text-xs uppercase tracking-widest">Découvrir</span>
        <motion.div
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-primary-foreground/60 to-transparent origin-top"
        />
      </motion.div>
    </section>
  );
};

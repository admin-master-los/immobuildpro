import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Clock, Users, CheckCircle2 } from 'lucide-react';

const stats = [
  { value: 250, suffix: '+', label: 'Projets réalisés', icon: CheckCircle2 },
  { value: 25, suffix: '', label: 'Années d\'expérience', icon: Clock },
  { value: 150, suffix: '+', label: 'Collaborateurs', icon: Users },
  { value: 98, suffix: '%', label: 'Clients satisfaits', icon: Award },
];

const reasons = [
  {
    icon: Shield,
    title: 'Garantie décennale',
    description: 'Tous nos ouvrages sont couverts par une garantie décennale complète.',
  },
  {
    icon: Award,
    title: 'Certifications qualité',
    description: 'ISO 9001, NF Habitat et Qualibat : nos certifications sont votre assurance.',
  },
  {
    icon: Clock,
    title: 'Respect des délais',
    description: 'Engagement contractuel sur les délais avec pénalités de retard.',
  },
  {
    icon: Users,
    title: 'Équipe expérimentée',
    description: 'Des experts métiers à chaque étape de votre projet immobilier.',
  },
];

const headerVariants = {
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

const statsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const statItemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const
    }
  }
};

const reasonsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};

const reasonItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const
    }
  }
};

const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isVisible, end, duration]);

  return { count, ref };
};

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const { count, ref } = useCountUp(stat.value);
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      variants={statItemVariants}
      className="text-center p-8"
    >
      <Icon className="w-8 h-8 text-gold mx-auto mb-4" />
      <p className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-2">
        {count}
        {stat.suffix}
      </p>
      <p className="text-primary-foreground/70 text-sm uppercase tracking-wider">
        {stat.label}
      </p>
    </motion.div>
  );
};

export const TrustSection = () => {
  return (
    <section id="confiance" className="section-padding bg-section-light">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-semibold uppercase tracking-widest">
            Notre engagement
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
            Pourquoi nous faire confiance
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-lg">
            Depuis plus de 25 ans, nous bâtissons notre réputation sur des valeurs 
            fondamentales : excellence, transparence et satisfaction client.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={statsContainerVariants}
          className="bg-section-navy mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-primary-foreground/10">
            {stats.map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={reasonsContainerVariants}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                variants={reasonItemVariants}
                className="bg-card p-8 card-hover text-center group"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

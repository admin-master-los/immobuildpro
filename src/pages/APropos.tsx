import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Building2,
  ThumbsUp,
  Shield,
  Clock,
  Sparkles,
  ArrowRight,
  Linkedin,
  Mail
} from 'lucide-react';
import { AnimatedSection, AnimatedItem, AnimatedHeading, AnimatedText } from '@/components/AnimatedSection';
import { staggerContainer, gridStaggerContainer, animationVariants } from '@/hooks/useScrollAnimation';

const stats = [
  { value: '25+', label: 'Années d\'expérience', icon: Clock },
  { value: '180+', label: 'Projets réalisés', icon: Building2 },
  { value: '95%', label: 'Clients satisfaits', icon: ThumbsUp },
  { value: '50+', label: 'Collaborateurs experts', icon: Users },
];

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'Transformer vos ambitions immobilières en réalisations concrètes, durables et valorisantes, en alliant expertise technique et accompagnement humain.'
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'Devenir le partenaire de référence en immobilier et construction en Île-de-France, reconnu pour l\'excellence de nos réalisations et la satisfaction de nos clients.'
  },
  {
    icon: Heart,
    title: 'Valeurs',
    description: 'Intégrité, excellence, engagement et proximité guident chacune de nos actions. Nous construisons des bâtiments, mais surtout des relations de confiance durables.'
  }
];

const team = [
  {
    name: 'Jean-Pierre Martin',
    role: 'Président Directeur Général',
    expertise: 'Stratégie & Développement',
    bio: '30 ans d\'expérience dans l\'immobilier et la construction.'
  },
  {
    name: 'Marie Dubois',
    role: 'Directrice des Opérations',
    expertise: 'Gestion de projets',
    bio: 'Experte en pilotage de chantiers complexes et grands projets.'
  },
  {
    name: 'Thomas Laurent',
    role: 'Directeur Technique',
    expertise: 'Ingénierie & Construction',
    bio: 'Ingénieur spécialisé dans les constructions durables.'
  },
  {
    name: 'Sophie Bernard',
    role: 'Directrice Commerciale',
    expertise: 'Relations clients',
    bio: '15 ans d\'expertise en promotion immobilière.'
  }
];

const differentiators = [
  {
    icon: Shield,
    title: 'Garanties solides',
    description: 'Assurances complètes, garantie décennale et suivi post-livraison pour votre tranquillité.'
  },
  {
    icon: Sparkles,
    title: 'Innovation continue',
    description: 'Technologies modernes, matériaux performants et méthodes de construction innovantes.'
  },
  {
    icon: Clock,
    title: 'Respect des délais',
    description: 'Planning rigoureux et communication transparente à chaque étape du projet.'
  },
  {
    icon: Award,
    title: 'Qualité certifiée',
    description: 'Certifications ISO et labels environnementaux pour une qualité irréprochable.'
  }
];

const APropos = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(255,255,255,0.1) 100px, rgba(255,255,255,0.1) 101px)`,
          }} />
        </div>
        
        <div className="container-custom relative z-10">
          <AnimatedSection animation="fadeUp">
            <span className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium tracking-wider uppercase mb-6">
              À propos de nous
            </span>
          </AnimatedSection>
          
          <AnimatedHeading as="h1" className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground max-w-4xl mb-6">
            Bâtir l'excellence depuis plus de 25 ans
          </AnimatedHeading>
          
          <AnimatedText className="text-xl text-primary-foreground/80 max-w-2xl" delay={0.3}>
            ImmoBuild Pro conjugue expertise technique, vision stratégique et engagement humain pour concrétiser vos projets immobiliers les plus ambitieux.
          </AnimatedText>
        </div>
      </section>

      {/* Stats Bar */}
      <section ref={statsRef} className="bg-gold py-12">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate={statsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={animationVariants.fadeUpStagger}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-4xl md:text-5xl font-display font-bold text-primary mb-1">
                  {stat.value}
                </p>
                <p className="text-primary/70 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Company Story / Values */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <AnimatedHeading className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Notre Histoire, Notre ADN
            </AnimatedHeading>
            <AnimatedText className="text-lg text-muted-foreground">
              Fondée en 1998, ImmoBuild Pro s'est imposée comme un acteur majeur de l'immobilier et de la construction en Île-de-France grâce à une philosophie claire.
            </AnimatedText>
          </AnimatedSection>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={gridStaggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={animationVariants.fadeUpStagger}
                className="bg-secondary p-8 md:p-10"
              >
                <div className="w-14 h-14 bg-gold flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-sm font-medium tracking-wider uppercase mb-4">
              Notre équipe
            </span>
            <AnimatedHeading className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Des Experts Passionnés
            </AnimatedHeading>
            <AnimatedText className="text-lg text-muted-foreground">
              Une équipe de professionnels chevronnés, unis par la passion de l'excellence et l'engagement envers nos clients.
            </AnimatedText>
          </AnimatedSection>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={gridStaggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={animationVariants.fadeUpStagger}
                className="bg-background p-6 group card-hover"
              >
                {/* Avatar placeholder */}
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Users className="w-10 h-10 text-primary/40" />
                </div>
                
                <div className="text-center">
                  <h4 className="text-xl font-display font-bold text-primary mb-1">
                    {member.name}
                  </h4>
                  <p className="text-gold font-medium text-sm mb-2">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm mb-4">
                    {member.bio}
                  </p>
                  
                  <div className="flex justify-center gap-3">
                    <a href="#" className="w-8 h-8 bg-primary/5 flex items-center justify-center hover:bg-gold/20 transition-colors">
                      <Linkedin className="w-4 h-4 text-primary" />
                    </a>
                    <a href="#" className="w-8 h-8 bg-primary/5 flex items-center justify-center hover:bg-gold/20 transition-colors">
                      <Mail className="w-4 h-4 text-primary" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection animation="slideLeft">
              <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-sm font-medium tracking-wider uppercase mb-4">
                Nos engagements
              </span>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                Pourquoi choisir ImmoBuild Pro ?
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8">
                Notre différence réside dans notre approche globale : expertise technique de pointe, accompagnement humain personnalisé et engagement sans faille sur la qualité et les délais.
              </p>

              <div className="space-y-6">
                {differentiators.slice(0, 2).map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideRight">
              <div className="space-y-6">
                {differentiators.slice(2).map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Visual element */}
              <div className="mt-8 relative">
                <div className="aspect-video bg-primary/5 flex items-center justify-center">
                  <Building2 className="w-24 h-24 text-gold/20" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-gold px-6 py-4">
                  <p className="text-2xl font-display font-bold text-primary">25+</p>
                  <p className="text-sm text-primary/70">ans d'excellence</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <AnimatedSection animation="scaleIn">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
              Construisons ensemble
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
              Votre projet mérite l'expertise d'une équipe passionnée. Rencontrons-nous pour en discuter.
            </p>
            <Link to="/demander-devis">
              <Button className="btn-gold rounded-none text-lg px-10 py-6">
                Demander un devis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default APropos;

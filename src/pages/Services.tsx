import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Building2, 
  HardHat, 
  Paintbrush, 
  FileSearch,
  CheckCircle,
  ArrowRight,
  Users,
  Clock,
  Shield,
  Award
} from 'lucide-react';
import { AnimatedSection, AnimatedItem, AnimatedHeading, AnimatedText } from '@/components/AnimatedSection';
import { staggerContainer, gridStaggerContainer, animationVariants } from '@/hooks/useScrollAnimation';

const services = [
  {
    id: 'promotion',
    icon: Building2,
    title: 'Promotion Immobilière',
    shortDesc: 'Développement et commercialisation de programmes immobiliers neufs.',
    context: 'Le marché immobilier français évolue rapidement. Les investisseurs et acquéreurs recherchent des biens de qualité, bien situés et répondant aux nouvelles normes environnementales.',
    value: 'Nous identifions les meilleures opportunités foncières, concevons des programmes attractifs et assurons leur commercialisation avec un accompagnement personnalisé de chaque acquéreur.',
    benefits: [
      'Analyse approfondie du marché local',
      'Conception architecturale innovante',
      'Respect des normes environnementales',
      'Accompagnement client personnalisé'
    ]
  },
  {
    id: 'construction',
    icon: HardHat,
    title: 'Construction BTP',
    shortDesc: 'Construction de bâtiments résidentiels, commerciaux et industriels.',
    context: 'La construction moderne exige expertise technique, respect des délais et maîtrise budgétaire. Chaque projet présente ses défis uniques nécessitant une approche sur-mesure.',
    value: 'Notre équipe de professionnels chevronnés pilote vos projets de A à Z, garantissant qualité d\'exécution, respect des délais et transparence totale sur les coûts.',
    benefits: [
      'Gestion de projet rigoureuse',
      'Équipes qualifiées et certifiées',
      'Matériaux de première qualité',
      'Garantie décennale incluse'
    ]
  },
  {
    id: 'renovation',
    icon: Paintbrush,
    title: 'Rénovation & Réhabilitation',
    shortDesc: 'Transformation et valorisation de biens existants.',
    context: 'Rénover un bien immobilier représente souvent un investissement judicieux. Qu\'il s\'agisse de moderniser, d\'agrandir ou de restructurer, chaque intervention doit être pensée pour maximiser la valeur du bien.',
    value: 'Nous transformons vos espaces en préservant leur caractère tout en les adaptant aux usages modernes et aux standards énergétiques actuels.',
    benefits: [
      'Diagnostic technique complet',
      'Préservation du patrimoine',
      'Amélioration énergétique',
      'Valorisation du bien'
    ]
  },
  {
    id: 'conseil',
    icon: FileSearch,
    title: 'Études & Conseil',
    shortDesc: 'Expertise technique et accompagnement stratégique pour vos projets.',
    context: 'Avant tout investissement immobilier ou projet de construction, une analyse approfondie est indispensable pour minimiser les risques et optimiser le retour sur investissement.',
    value: 'Nos experts vous accompagnent dans l\'évaluation de vos projets avec des études de faisabilité, des analyses financières et des recommandations stratégiques personnalisées.',
    benefits: [
      'Études de faisabilité détaillées',
      'Analyse financière et ROI',
      'Conseil réglementaire',
      'Stratégie d\'optimisation'
    ]
  }
];

const values = [
  { icon: Shield, title: 'Fiabilité', desc: 'Engagements tenus, délais respectés' },
  { icon: Award, title: 'Excellence', desc: 'Qualité irréprochable à chaque étape' },
  { icon: Users, title: 'Proximité', desc: 'Interlocuteur unique et disponible' },
  { icon: Clock, title: 'Réactivité', desc: 'Réponses rapides, décisions efficaces' }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container-custom relative z-10">
          <AnimatedSection animation="fadeUp">
            <span className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium tracking-wider uppercase mb-6">
              Notre expertise
            </span>
          </AnimatedSection>
          
          <AnimatedHeading as="h1" className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground max-w-4xl mb-6">
            Des solutions complètes pour tous vos projets immobiliers
          </AnimatedHeading>
          
          <AnimatedText className="text-xl text-primary-foreground/80 max-w-2xl" delay={0.3}>
            De la conception à la livraison, nous mettons notre savoir-faire au service de vos ambitions immobilières avec rigueur et professionnalisme.
          </AnimatedText>
        </div>
      </section>

      {/* Values Bar */}
      <section className="bg-gold py-8">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={animationVariants.fadeUpStagger}
                className="flex items-center gap-3"
              >
                <value.icon className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-semibold text-primary">{value.title}</p>
                  <p className="text-sm text-primary/70">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <AnimatedHeading className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Nos Domaines d'Expertise
            </AnimatedHeading>
            <AnimatedText className="text-lg text-muted-foreground">
              Quatre pôles de compétences complémentaires pour répondre à l'ensemble de vos besoins immobiliers et construction.
            </AnimatedText>
          </AnimatedSection>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={gridStaggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={animationVariants.fadeUpStagger}
                className="group bg-background border border-border p-8 md:p-10 card-hover"
              >
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 bg-primary flex items-center justify-center flex-shrink-0 group-hover:bg-gold transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-primary-foreground group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 text-gold font-medium mt-6 group/link"
                >
                  <span className="link-underline">En savoir plus</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-secondary' : 'bg-background'}`}
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <AnimatedSection animation={index % 2 === 0 ? 'slideLeft' : 'slideRight'} className="order-2 lg:order-1">
                <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-sm font-medium tracking-wider uppercase mb-4">
                  {service.title}
                </span>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                  Une approche experte et personnalisée
                </h2>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Contexte</h4>
                    <p className="text-muted-foreground">{service.context}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Notre valeur ajoutée</h4>
                    <p className="text-muted-foreground">{service.value}</p>
                  </div>
                </div>

                <Link to="/demander-devis" className="inline-block mt-8">
                  <Button className="btn-gold rounded-none">
                    Demander un devis
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </AnimatedSection>

              <AnimatedSection 
                animation={index % 2 === 0 ? 'slideRight' : 'slideLeft'}
                className="order-1 lg:order-2"
              >
                <div className="relative">
                  <div className="aspect-[4/3] bg-primary/5 flex items-center justify-center">
                    <service.icon className="w-32 h-32 text-gold/30" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">0{index + 1}</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <AnimatedSection animation="scaleIn">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
              Parlons de votre projet
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
              Chaque projet est unique. Contactez-nous pour une étude personnalisée et gratuite de vos besoins.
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

export default Services;

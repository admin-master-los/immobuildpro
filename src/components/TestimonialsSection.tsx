import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonials = [
  {
    id: 1,
    name: 'Marie Dupont',
    role: 'Directrice Générale',
    company: 'Groupe Immobilier Parisien',
    rating: 5,
    content: "ImmoBuild Pro a transformé notre vision en réalité. Leur expertise en construction et leur attention aux détails ont dépassé toutes nos attentes. Un partenaire de confiance pour tous nos projets immobiliers.",
    avatar: 'MD'
  },
  {
    id: 2,
    name: 'Jean-Pierre Martin',
    role: 'Promoteur Immobilier',
    company: 'Martin & Associés',
    rating: 5,
    content: "Collaboration exceptionnelle sur notre projet de résidence haut de gamme. L'équipe a su respecter les délais et le budget tout en maintenant une qualité irréprochable. Je recommande vivement.",
    avatar: 'JM'
  },
  {
    id: 3,
    name: 'Sophie Bernard',
    role: 'Architecte',
    company: 'Studio B Architecture',
    rating: 5,
    content: "Travailler avec ImmoBuild Pro est un vrai plaisir. Leur équipe technique comprend parfaitement les contraintes architecturales et propose toujours des solutions innovantes et élégantes.",
    avatar: 'SB'
  },
  {
    id: 4,
    name: 'Laurent Rousseau',
    role: 'Investisseur',
    company: 'Capital Immo France',
    rating: 4,
    content: "Des professionnels sérieux et compétents. Leur transparence sur les coûts et les délais nous a permis de planifier nos investissements avec confiance. Excellent retour sur investissement.",
    avatar: 'LR'
  },
  {
    id: 5,
    name: 'Claire Moreau',
    role: 'Directrice de Projet',
    company: 'Nexity',
    rating: 5,
    content: "ImmoBuild Pro incarne l'excellence dans le secteur du BTP. Leur engagement qualité et leur réactivité font d'eux un partenaire privilégié pour nos opérations les plus ambitieuses.",
    avatar: 'CM'
  }
];

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' as const }
  }
};

const carouselVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.3, ease: 'easeOut' as const }
  }
};

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`w-5 h-5 ${
            index < rating
              ? 'fill-accent text-accent'
              : 'fill-muted text-muted-foreground'
          }`}
        />
      ))}
    </div>
  );
};

export const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-primary"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={headerVariants}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent font-medium tracking-wider uppercase text-sm mb-4">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ce que disent nos clients
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Découvrez les retours d'expérience de nos partenaires et clients qui nous font confiance pour leurs projets immobiliers et de construction.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={carouselVariants}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <div className="h-full bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    {/* Quote Icon */}
                    <div className="mb-6">
                      <Quote className="w-10 h-10 text-accent/30" />
                    </div>

                    {/* Rating */}
                    <div className="mb-4">
                      <StarRating rating={testimonial.rating} />
                    </div>

                    {/* Content */}
                    <p className="text-muted-foreground leading-relaxed mb-6 min-h-[120px]">
                      "{testimonial.content}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6 border-t border-border">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                        <p className="text-sm text-accent font-medium">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="relative inset-0 translate-x-0 translate-y-0 bg-background hover:bg-accent hover:text-accent-foreground border-accent/30" />
              <CarouselNext className="relative inset-0 translate-x-0 translate-y-0 bg-background hover:bg-accent hover:text-accent-foreground border-accent/30" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

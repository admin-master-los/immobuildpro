import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const projects = [
  {
    id: 1,
    title: 'Résidence Les Jardins du Lac',
    location: 'Lyon 6ème',
    type: 'Résidentiel',
    units: '48 appartements',
    image: project1,
    status: 'En cours',
  },
  {
    id: 2,
    title: 'Tour Horizon Business',
    location: 'Paris La Défense',
    type: 'Bureaux',
    units: '12 000 m²',
    image: project2,
    status: 'Livré',
  },
  {
    id: 3,
    title: 'Villa Prestige Côte d\'Azur',
    location: 'Nice',
    type: 'Résidentiel haut de gamme',
    units: '450 m²',
    image: project3,
    status: 'Livré',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut' as const
    }
  }
};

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

export const ProjectsSection = () => {
  return (
    <section id="projets" className="section-padding bg-section-light">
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
            Portfolio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
            Nos projets immobiliers
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-lg">
            Découvrez nos réalisations emblématiques, témoins de notre savoir-faire 
            et de notre engagement envers l'excellence.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group bg-card card-hover overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Status Badge */}
                <div
                  className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                    project.status === 'En cours'
                      ? 'bg-gold text-primary'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {project.status}
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link
                    to={`/projets/${project.id}`}
                    className="w-12 h-12 bg-gold flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300"
                  >
                    <ArrowUpRight className="w-6 h-6 text-primary" />
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>{project.location}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-primary mb-2 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{project.type}</span>
                  <span className="font-medium">{project.units}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/projets" className="inline-flex items-center gap-2 text-primary font-medium hover:text-gold transition-colors link-underline">
            Voir tous nos projets
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

import { useState } from 'react';
import { motion } from 'framer-motion';
import before1 from '@/assets/before-1.jpg';
import after1 from '@/assets/after-1.jpg';
import before2 from '@/assets/before-2.jpg';
import after2 from '@/assets/after-2.jpg';

const works = [
  {
    id: 1,
    title: 'Centre Commercial Étoile',
    location: 'Marseille',
    description: 'Rénovation complète de la façade et modernisation des espaces commerciaux',
    before: before1,
    after: after1,
  },
  {
    id: 2,
    title: 'Immeuble Haussmannien',
    location: 'Paris 8ème',
    description: 'Restauration patrimoniale et mise aux normes énergétiques',
    before: before2,
    after: after2,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: 'easeOut' as const
    }
  }
};

export const WorksSection = () => {
  const [activeSliders, setActiveSliders] = useState<{ [key: number]: number }>({
    1: 50,
    2: 50,
  });

  const handleSliderChange = (id: number, value: number) => {
    setActiveSliders((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section id="realisations" className="section-padding bg-background">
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
            Transformations
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
            Nos chantiers réalisés
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-lg">
            Glissez pour découvrir l'ampleur de nos transformations. 
            Chaque projet témoigne de notre capacité à sublimer l'existant.
          </p>
        </motion.div>

        {/* Before/After Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-12"
        >
          {works.map((work) => (
            <motion.div key={work.id} variants={itemVariants} className="group">
              {/* Before/After Slider */}
              <div className="relative h-80 sm:h-96 overflow-hidden bg-muted">
                {/* After Image (Background) */}
                <img
                  src={work.after}
                  alt={`${work.title} - Après`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Before Image (Overlay with clip) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - activeSliders[work.id]}% 0 0)` }}
                >
                  <img
                    src={work.before}
                    alt={`${work.title} - Avant`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* Slider Line */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-gold cursor-ew-resize z-10"
                  style={{ left: `${activeSliders[work.id]}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-lg">
                    <svg
                      className="w-5 h-5 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                      />
                    </svg>
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute top-4 left-4 bg-primary/80 text-primary-foreground px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  Avant
                </div>
                <div className="absolute top-4 right-4 bg-gold text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  Après
                </div>

                {/* Range Input (Hidden but functional) */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={activeSliders[work.id]}
                  onChange={(e) => handleSliderChange(work.id, Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>

              {/* Work Info */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-6"
              >
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>{work.location}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-primary mb-2">
                  {work.title}
                </h3>
                <p className="text-muted-foreground">{work.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

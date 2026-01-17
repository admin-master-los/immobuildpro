import { motion } from 'framer-motion';

const partners = [
  { name: 'Bouygues Construction', initials: 'BC' },
  { name: 'Vinci Immobilier', initials: 'VI' },
  { name: 'BNP Paribas Real Estate', initials: 'BP' },
  { name: 'Crédit Agricole Immobilier', initials: 'CA' },
  { name: 'Eiffage Construction', initials: 'EC' },
  { name: 'Nexity', initials: 'NX' },
];

const certifications = [
  { name: 'ISO 9001', year: '2024' },
  { name: 'NF Habitat HQE', year: '2024' },
  { name: 'Qualibat RGE', year: '2024' },
  { name: 'BREEAM Excellent', year: '2023' },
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

const partnersContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

const partnerItemVariants = {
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

const certContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const certItemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const
    }
  }
};

export const PartnersSection = () => {
  return (
    <section id="partenaires" className="section-padding bg-background">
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
            Écosystème
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
            Nos partenaires & certifications
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-lg">
            Nous travaillons avec les acteurs majeurs du secteur et sommes 
            reconnus par les plus hautes instances de certification.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-10"
          >
            Ils nous font confiance
          </motion.h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={partnersContainerVariants}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                variants={partnerItemVariants}
                className="bg-secondary h-24 flex items-center justify-center group hover:bg-primary transition-colors duration-300"
              >
                <div className="text-center">
                  <span className="font-display text-2xl font-bold text-primary group-hover:text-primary-foreground transition-colors">
                    {partner.initials}
                  </span>
                  <p className="text-xs text-muted-foreground group-hover:text-primary-foreground/70 mt-1 transition-colors">
                    {partner.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-border pt-16"
        >
          <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-10">
            Nos certifications
          </h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={certContainerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={certItemVariants}
                className="text-center p-6 border border-border hover:border-gold transition-colors group"
              >
                <div className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold text-xs font-bold">✓</span>
                </div>
                <h4 className="font-display text-lg font-semibold text-primary group-hover:text-gold transition-colors">
                  {cert.name}
                </h4>
                <p className="text-muted-foreground text-sm mt-1">
                  Certifié {cert.year}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

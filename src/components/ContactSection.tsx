import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adresse',
    lines: ['45 Avenue des Champs-Élysées', '75008 Paris, France'],
  },
  {
    icon: Phone,
    title: 'Téléphone',
    lines: ['+33 1 23 45 67 89', '+33 1 23 45 67 90'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['contact@immobuildpro.fr', 'projets@immobuildpro.fr'],
  },
  {
    icon: Clock,
    title: 'Horaires',
    lines: ['Lun - Ven: 9h00 - 18h00', 'Sam: Sur rendez-vous'],
  },
];

const leftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut' as const
    }
  }
};

const rightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut' as const
    }
  }
};

const contactItemsVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const contactItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const
    }
  }
};

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only - no actual submission
    alert('Merci pour votre message ! Nous vous recontacterons dans les plus brefs délais.');
  };

  return (
    <section id="contact" className="section-padding bg-section-navy">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={leftVariants}
          >
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              Contact
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mt-4 mb-6">
              Parlons de votre projet
            </h2>
            <div className="w-20 h-1 bg-gold mb-8" />
            <p className="text-primary-foreground/70 text-lg mb-12 leading-relaxed">
              Vous avez un projet immobilier ou de construction ? 
              Notre équipe d'experts est à votre disposition pour étudier 
              votre demande et vous proposer des solutions sur mesure.
            </p>

            {/* Contact Info Grid */}
            <motion.div
              variants={contactItemsVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-8"
            >
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div key={index} variants={contactItemVariants} className="flex gap-4">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-foreground mb-1">
                        {info.title}
                      </h4>
                      {info.lines.map((line, i) => (
                        <p key={i} className="text-primary-foreground/60 text-sm">
                          {line}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={rightVariants}
            className="bg-card p-8 lg:p-10"
          >
            <h3 className="font-display text-2xl font-semibold text-primary mb-6">
              Demander un devis gratuit
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nom complet *
                  </label>
                  <Input
                    type="text"
                    placeholder="Votre nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="rounded-none border-border focus:border-gold h-12"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="votre@email.fr"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-none border-border focus:border-gold h-12"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Téléphone
                  </label>
                  <Input
                    type="tel"
                    placeholder="+33 6 12 34 56 78"
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className="rounded-none border-border focus:border-gold h-12"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sujet *
                  </label>
                  <select
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    className="w-full h-12 px-3 border border-border bg-background text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    required
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="construction">Construction neuve</option>
                    <option value="renovation">Rénovation</option>
                    <option value="promotion">Promotion immobilière</option>
                    <option value="autre">Autre demande</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Votre message *
                </label>
                <Textarea
                  placeholder="Décrivez votre projet..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="rounded-none border-border focus:border-gold min-h-[140px] resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                className="btn-gold rounded-none w-full text-base h-14 group"
              >
                Envoyer ma demande
                <Send className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

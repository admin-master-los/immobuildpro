import { Facebook, Linkedin, Instagram, ArrowUp } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Construction neuve', href: '#' },
    { label: 'Rénovation', href: '#' },
    { label: 'Promotion immobilière', href: '#' },
    { label: 'Conseil & Expertise', href: '#' },
  ],
  company: [
    { label: 'À propos', href: '#' },
    { label: 'Notre équipe', href: '#' },
    { label: 'Carrières', href: '#' },
    { label: 'Actualités', href: '#' },
  ],
  legal: [
    { label: 'Mentions légales', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'CGV', href: '#' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gold flex items-center justify-center">
                <span className="font-display font-bold text-primary text-lg">I</span>
              </div>
              <span className="font-display font-semibold text-xl tracking-tight">
                ImmoBuild Pro
              </span>
            </div>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed max-w-sm">
              Promoteur et constructeur de référence depuis 1998. 
              Nous bâtissons l'avenir avec passion et excellence.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-colors group"
                  >
                    <Icon className="w-5 h-5 text-primary-foreground group-hover:text-primary transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4 uppercase tracking-wider text-sm">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4 uppercase tracking-wider text-sm">
              Entreprise
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4 uppercase tracking-wider text-sm">
              Légal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} ImmoBuild Pro. Tous droits réservés.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-primary-foreground/50 hover:text-gold transition-colors text-sm group"
          >
            Retour en haut
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

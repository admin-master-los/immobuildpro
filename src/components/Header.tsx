import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projets', href: '/projets' },
  { label: 'Blog', href: '/blog' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/#contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On non-home pages, always show scrolled style
  const showScrolledStyle = isScrolled || !isHomePage;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showScrolledStyle
          ? 'bg-background/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gold flex items-center justify-center">
            <span className="font-display font-bold text-primary text-lg">I</span>
          </div>
          <span
            className={`font-display font-semibold text-xl tracking-tight transition-colors ${
              showScrolledStyle ? 'text-primary' : 'text-primary-foreground'
            }`}
          >
            ImmoBuild Pro
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium tracking-wide link-underline transition-colors ${
                showScrolledStyle
                  ? 'text-foreground hover:text-gold'
                  : 'text-primary-foreground hover:text-gold'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+33123456789"
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              showScrolledStyle ? 'text-foreground' : 'text-primary-foreground'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>01 23 45 67 89</span>
          </a>
          <Link to="/demander-devis">
            <Button variant="default" className="btn-gold rounded-none">
              Demander un devis
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={`w-6 h-6 ${showScrolledStyle ? 'text-primary' : 'text-primary-foreground'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${showScrolledStyle ? 'text-primary' : 'text-primary-foreground'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <nav className="container-custom py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground text-lg font-medium py-2 border-b border-border hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Link to="/demander-devis" className="w-full">
              <Button variant="default" className="btn-gold rounded-none mt-4 w-full">
                Demander un devis
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

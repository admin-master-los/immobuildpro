import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle2, 
  Shield, 
  Award, 
  Users, 
  Building2, 
  Hammer, 
  Home, 
  ArrowRight, 
  ArrowLeft,
  Star,
  Quote
} from 'lucide-react';

const projectTypes = [
  { 
    id: 'immobilier', 
    label: 'Projet immobilier', 
    icon: Building2, 
    description: 'Achat, vente ou promotion immobilière' 
  },
  { 
    id: 'construction', 
    label: 'Construction neuve', 
    icon: Home, 
    description: 'Maison individuelle ou immeuble' 
  },
  { 
    id: 'renovation', 
    label: 'Rénovation', 
    icon: Hammer, 
    description: 'Réhabilitation et modernisation' 
  },
];

const budgetRanges = [
  { id: 'small', label: 'Moins de 100 000 €' },
  { id: 'medium', label: '100 000 € - 500 000 €' },
  { id: 'large', label: '500 000 € - 1 000 000 €' },
  { id: 'enterprise', label: 'Plus de 1 000 000 €' },
];

const stats = [
  { value: '250+', label: 'Projets réalisés' },
  { value: '25 ans', label: 'D\'expérience' },
  { value: '98%', label: 'Clients satisfaits' },
];

const testimonials = [
  {
    quote: "ImmoBuild Pro a transformé notre vision en réalité. Professionnalisme exemplaire.",
    author: "Marie D.",
    role: "Propriétaire, Lyon",
    rating: 5
  },
  {
    quote: "Délais respectés, qualité irréprochable. Je recommande vivement.",
    author: "Jean-Pierre M.",
    role: "Investisseur immobilier",
    rating: 5
  }
];

const DemanderDevis = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: '',
    description: '',
    budget: '',
    nom: '',
    email: '',
    telephone: '',
    ville: '',
    message: '',
  });

  const totalSteps = 4;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only - no actual submission
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                Devis gratuit
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Concrétisez votre projet immobilier
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-2xl mx-auto">
                Remplissez ce formulaire en quelques étapes simples et recevez une estimation 
                personnalisée sous 48 heures. Notre équipe d'experts vous accompagne de A à Z.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form Column */}
              <div className="lg:col-span-2">
                <div className="bg-card shadow-lg p-8 md:p-12">
                  {/* Progress Indicator */}
                  <div className="mb-10">
                    <div className="flex items-center justify-between mb-4">
                      {Array.from({ length: totalSteps }).map((_, index) => (
                        <div key={index} className="flex items-center flex-1">
                          <div 
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors
                              ${index + 1 <= currentStep 
                                ? 'bg-gold text-primary' 
                                : 'bg-secondary text-muted-foreground'
                              }`}
                          >
                            {index + 1 < currentStep ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              index + 1
                            )}
                          </div>
                          {index < totalSteps - 1 && (
                            <div 
                              className={`flex-1 h-1 mx-2 transition-colors
                                ${index + 1 < currentStep ? 'bg-gold' : 'bg-secondary'}`
                              }
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Type de projet</span>
                      <span>Description</span>
                      <span>Budget</span>
                      <span>Coordonnées</span>
                    </div>
                  </div>

                  {/* Form Steps */}
                  <form onSubmit={handleSubmit}>
                    {/* Step 1: Project Type */}
                    {currentStep === 1 && (
                      <div className="animate-fade-in">
                        <h2 className="font-display text-2xl font-semibold text-primary mb-2">
                          Quel type de projet envisagez-vous ?
                        </h2>
                        <p className="text-muted-foreground mb-8">
                          Sélectionnez la catégorie qui correspond le mieux à votre besoin.
                        </p>
                        <div className="grid gap-4">
                          {projectTypes.map((type) => {
                            const Icon = type.icon;
                            return (
                              <button
                                key={type.id}
                                type="button"
                                onClick={() => updateFormData('projectType', type.id)}
                                className={`flex items-center gap-6 p-6 border-2 transition-all text-left
                                  ${formData.projectType === type.id 
                                    ? 'border-gold bg-gold/5' 
                                    : 'border-border hover:border-gold/50'
                                  }`}
                              >
                                <div className={`w-14 h-14 flex items-center justify-center
                                  ${formData.projectType === type.id ? 'bg-gold' : 'bg-secondary'}`}
                                >
                                  <Icon className={`w-7 h-7 ${formData.projectType === type.id ? 'text-primary' : 'text-muted-foreground'}`} />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-primary">{type.label}</h3>
                                  <p className="text-sm text-muted-foreground">{type.description}</p>
                                </div>
                                {formData.projectType === type.id && (
                                  <CheckCircle2 className="w-6 h-6 text-gold ml-auto" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Step 2: Description */}
                    {currentStep === 2 && (
                      <div className="animate-fade-in">
                        <h2 className="font-display text-2xl font-semibold text-primary mb-2">
                          Décrivez votre projet
                        </h2>
                        <p className="text-muted-foreground mb-8">
                          Plus vous êtes précis, plus notre estimation sera adaptée à vos besoins.
                        </p>
                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm font-medium text-primary mb-2">
                              Description du projet *
                            </label>
                            <textarea
                              value={formData.description}
                              onChange={(e) => updateFormData('description', e.target.value)}
                              rows={6}
                              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-gold transition-colors resize-none"
                              placeholder="Décrivez votre projet en quelques lignes : surface souhaitée, emplacement, spécificités techniques..."
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-primary mb-2">
                              Localisation souhaitée
                            </label>
                            <input
                              type="text"
                              value={formData.ville}
                              onChange={(e) => updateFormData('ville', e.target.value)}
                              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-gold transition-colors"
                              placeholder="Ville ou région"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Budget */}
                    {currentStep === 3 && (
                      <div className="animate-fade-in">
                        <h2 className="font-display text-2xl font-semibold text-primary mb-2">
                          Quel est votre budget estimatif ?
                        </h2>
                        <p className="text-muted-foreground mb-8">
                          Cette indication nous permet de vous proposer des solutions adaptées.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {budgetRanges.map((range) => (
                            <button
                              key={range.id}
                              type="button"
                              onClick={() => updateFormData('budget', range.id)}
                              className={`p-6 border-2 transition-all text-center
                                ${formData.budget === range.id 
                                  ? 'border-gold bg-gold/5' 
                                  : 'border-border hover:border-gold/50'
                                }`}
                            >
                              <span className="font-semibold text-primary">{range.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 4: Contact Details */}
                    {currentStep === 4 && (
                      <div className="animate-fade-in">
                        <h2 className="font-display text-2xl font-semibold text-primary mb-2">
                          Vos coordonnées
                        </h2>
                        <p className="text-muted-foreground mb-8">
                          Nous vous recontacterons sous 48 heures avec une proposition détaillée.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-primary mb-2">
                              Nom complet *
                            </label>
                            <input
                              type="text"
                              value={formData.nom}
                              onChange={(e) => updateFormData('nom', e.target.value)}
                              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-gold transition-colors"
                              placeholder="Jean Dupont"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-primary mb-2">
                              Téléphone *
                            </label>
                            <input
                              type="tel"
                              value={formData.telephone}
                              onChange={(e) => updateFormData('telephone', e.target.value)}
                              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-gold transition-colors"
                              placeholder="06 12 34 56 78"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-primary mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => updateFormData('email', e.target.value)}
                              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-gold transition-colors"
                              placeholder="jean.dupont@email.com"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-primary mb-2">
                              Message complémentaire
                            </label>
                            <textarea
                              value={formData.message}
                              onChange={(e) => updateFormData('message', e.target.value)}
                              rows={4}
                              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-gold transition-colors resize-none"
                              placeholder="Informations supplémentaires..."
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-10 pt-8 border-t border-border">
                      {currentStep > 1 ? (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handlePrev}
                          className="rounded-none px-6 py-3"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Précédent
                        </Button>
                      ) : (
                        <div />
                      )}
                      
                      {currentStep < totalSteps ? (
                        <Button
                          type="button"
                          onClick={handleNext}
                          className="btn-gold rounded-none"
                        >
                          Suivant
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="btn-gold rounded-none"
                        >
                          Envoyer ma demande de devis
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Trust Sidebar */}
              <div className="lg:col-span-1 space-y-8">
                {/* Stats Card */}
                <div className="bg-primary p-8">
                  <h3 className="font-display text-xl font-semibold text-primary-foreground mb-6">
                    ImmoBuild Pro en chiffres
                  </h3>
                  <div className="space-y-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gold flex items-center justify-center">
                          <span className="font-bold text-primary text-sm">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-display text-2xl font-bold text-primary-foreground">
                            {stat.value}
                          </p>
                          <p className="text-primary-foreground/60 text-sm">{stat.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="bg-secondary p-8">
                  <h3 className="font-display text-xl font-semibold text-primary mb-6">
                    Nos certifications
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Shield className="w-6 h-6 text-gold" />
                      <span className="text-sm text-foreground">Garantie décennale</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="w-6 h-6 text-gold" />
                      <span className="text-sm text-foreground">ISO 9001 certifié</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-gold" />
                      <span className="text-sm text-foreground">Qualibat RGE</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-6 h-6 text-gold" />
                      <span className="text-sm text-foreground">NF Habitat</span>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-card border border-border p-8">
                  <Quote className="w-8 h-8 text-gold mb-4" />
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className={index > 0 ? 'mt-6 pt-6 border-t border-border' : ''}>
                      <div className="flex gap-1 mb-3">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                        ))}
                      </div>
                      <p className="text-foreground text-sm italic mb-3">
                        "{testimonial.quote}"
                      </p>
                      <p className="text-sm font-semibold text-primary">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DemanderDevis;

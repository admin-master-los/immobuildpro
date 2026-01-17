import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Euro, 
  Ruler, 
  CheckCircle2,
  Quote,
  Star,
  Building2,
  Clock
} from 'lucide-react';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

// Mock project data
const projectsData: Record<string, {
  id: string;
  title: string;
  location: string;
  status: string;
  type: string;
  images: string[];
  overview: {
    context: string;
    objectives: string;
    challenges: string;
  };
  solution: {
    description: string;
    features: string[];
  };
  metrics: {
    duration: string;
    budget: string;
    type: string;
    result: string;
  };
  testimonial: {
    quote: string;
    author: string;
    role: string;
    rating: number;
  };
}> = {
  'residence-jardins-lac': {
    id: 'residence-jardins-lac',
    title: 'Résidence Les Jardins du Lac',
    location: 'Lyon 6ème, Rhône',
    status: 'En cours',
    type: 'Résidentiel haut de gamme',
    images: [project1, project2, project3],
    overview: {
      context: 'Dans le prestigieux 6ème arrondissement de Lyon, à proximité immédiate du Parc de la Tête d\'Or, ce programme résidentiel répond à une forte demande pour des logements haut de gamme alliant confort moderne et environnement naturel privilégié.',
      objectives: 'Créer 48 appartements d\'exception offrant des prestations premium : matériaux nobles, grandes terrasses avec vue parc, domotique intégrée et espaces communs paysagers. Atteindre la certification RT2020 et le label BBC Effinergie.',
      challenges: 'Intégration architecturale dans un quartier classé, gestion des contraintes environnementales liées à la proximité du parc, et coordination de 15 corps de métiers sur un planning serré de 24 mois.'
    },
    solution: {
      description: 'Une architecture contemporaine signée par un cabinet renommé, utilisant des façades en pierre de Bourgogne et verre structurel. Chaque appartement bénéficie d\'une double orientation et de terrasses végétalisées.',
      features: [
        'Architecture signée par un cabinet international',
        'Matériaux nobles : pierre, chêne massif, marbre',
        'Domotique complète et connectée',
        'Certification RT2020 et BBC Effinergie',
        'Espaces verts privatifs de 3000 m²',
        'Parking souterrain sécurisé avec bornes électriques'
      ]
    },
    metrics: {
      duration: '24 mois',
      budget: '18.5 M€',
      type: 'Résidentiel',
      result: '48 logements'
    },
    testimonial: {
      quote: 'ImmoBuild Pro a su comprendre notre vision et la concrétiser avec un professionnalisme remarquable. La qualité des finitions dépasse nos attentes. Nous recommandons vivement cette équipe pour tout projet d\'envergure.',
      author: 'François Duranton',
      role: 'Promoteur associé, Groupe Immobilier Rhône-Alpes',
      rating: 5
    }
  },
  'tour-horizon-business': {
    id: 'tour-horizon-business',
    title: 'Tour Horizon Business',
    location: 'Paris La Défense',
    status: 'Livré',
    type: 'Bureaux premium',
    images: [project2, project1, project3],
    overview: {
      context: 'Au cœur du quartier d\'affaires de La Défense, ce projet répond aux nouvelles exigences des entreprises internationales en matière d\'espaces de travail flexibles et éco-responsables.',
      objectives: 'Concevoir une tour de bureaux de 12 000 m² offrant des plateaux modulables, une efficacité énergétique exemplaire et des services premium pour attirer les sièges sociaux de grandes entreprises.',
      challenges: 'Construction en milieu urbain dense avec contraintes logistiques majeures, atteinte de la certification HQE Excellent et intégration de technologies smart building de dernière génération.'
    },
    solution: {
      description: 'Une tour de 15 étages avec façade bioclimatique intelligente, atrium central lumineux et plateaux de bureaux entièrement flexibles. Le bâtiment intègre un système de gestion technique centralisé.',
      features: [
        'Façade double peau bioclimatique',
        'Certification HQE Excellent obtenue',
        'Plateaux de 800 m² entièrement modulables',
        'Smart building avec GTB centralisée',
        'Rooftop aménagé avec vue panoramique',
        'Conciergerie d\'entreprise 24/7'
      ]
    },
    metrics: {
      duration: '30 mois',
      budget: '45 M€',
      type: 'Tertiaire',
      result: '12 000 m²'
    },
    testimonial: {
      quote: 'La Tour Horizon incarne parfaitement notre vision du bureau de demain. ImmoBuild Pro a relevé tous les défis techniques avec brio. Nos collaborateurs et nos clients sont ravis de cet environnement de travail exceptionnel.',
      author: 'Marie-Claire Beaumont',
      role: 'Directrice Immobilier, Groupe Techvision',
      rating: 5
    }
  },
  'villa-prestige-cote-azur': {
    id: 'villa-prestige-cote-azur',
    title: 'Villa Prestige Côte d\'Azur',
    location: 'Nice, Alpes-Maritimes',
    status: 'Livré',
    type: 'Résidentiel haut de gamme',
    images: [project3, project1, project2],
    overview: {
      context: 'Sur les hauteurs de Nice, avec une vue imprenable sur la Baie des Anges, cette villa d\'exception a été conçue pour un client international recherchant le summum du luxe méditerranéen contemporain.',
      objectives: 'Créer une résidence principale de 450 m² avec piscine à débordement, spa, cave à vin et dépendances, le tout intégré harmonieusement dans un jardin paysager de 2000 m².',
      challenges: 'Terrain en forte pente nécessitant des travaux de terrassement complexes, respect des contraintes PLU zone protégée, et gestion des artisans d\'exception pour les finitions haut de gamme.'
    },
    solution: {
      description: 'Architecture en cascade épousant la topographie naturelle, utilisant pierre locale, bois exotiques et grandes baies vitrées motorisées. Chaque espace de vie bénéficie de la vue mer.',
      features: [
        'Piscine à débordement 18m avec vue mer',
        'Spa privé avec hammam et sauna',
        'Cave à vin climatisée 500 bouteilles',
        'Domotique KNX complète',
        'Jardin méditerranéen paysager 2000 m²',
        'Garage souterrain 4 véhicules'
      ]
    },
    metrics: {
      duration: '18 mois',
      budget: '4.2 M€',
      type: 'Villa',
      result: '450 m²'
    },
    testimonial: {
      quote: 'Cette villa dépasse tout ce que j\'avais imaginé. L\'attention aux détails, la qualité des matériaux et le respect de nos souhaits ont été exemplaires. ImmoBuild Pro a créé notre havre de paix idéal.',
      author: 'Alexander V.',
      role: 'Propriétaire, Client international',
      rating: 5
    }
  }
};

// Default project for unknown IDs
const defaultProject = projectsData['residence-jardins-lac'];

const ProjetDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const project = id && projectsData[id] ? projectsData[id] : defaultProject;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="bg-primary py-12 md:py-16">
          <div className="container-custom">
            {/* Breadcrumb */}
            <Link 
              to="/projets" 
              className="inline-flex items-center gap-2 text-primary-foreground/60 hover:text-gold transition-colors text-sm mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux projets
            </Link>
            
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span 
                    className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider flex items-center gap-1
                      ${project.status === 'En cours' 
                        ? 'bg-gold text-primary' 
                        : 'bg-primary-foreground text-primary'
                      }`}
                  >
                    {project.status === 'Livré' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    {project.status}
                  </span>
                  <span className="text-primary-foreground/60 text-sm">{project.type}</span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-3">
                  {project.title}
                </h1>
                <div className="flex items-center gap-2 text-primary-foreground/70">
                  <MapPin className="w-5 h-5 text-gold" />
                  <span className="text-lg">{project.location}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="bg-secondary py-8">
          <div className="container-custom">
            <div className="relative aspect-[16/9] max-h-[600px] overflow-hidden bg-primary/5">
              <img
                src={project.images[currentImageIndex]}
                alt={`${project.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-primary/80 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-primary-foreground" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-primary/80 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-6 h-6 text-primary-foreground" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary/80 px-4 py-2">
                <span className="text-primary-foreground text-sm">
                  {currentImageIndex + 1} / {project.images.length}
                </span>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4 justify-center">
              {project.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-24 h-16 overflow-hidden transition-all
                    ${index === currentImageIndex 
                      ? 'ring-2 ring-gold' 
                      : 'opacity-60 hover:opacity-100'
                    }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Context */}
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary mb-4">
                    Contexte du projet
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.overview.context}
                  </p>
                </div>

                {/* Objectives */}
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary mb-4">
                    Objectifs
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.overview.objectives}
                  </p>
                </div>

                {/* Challenges */}
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary mb-4">
                    Défis rencontrés
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.overview.challenges}
                  </p>
                </div>

                {/* Solution */}
                <div className="bg-section-light p-8 md:p-10">
                  <h2 className="font-display text-2xl font-semibold text-primary mb-4">
                    Solution apportée
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.solution.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {project.solution.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar - Metrics */}
              <div className="lg:col-span-1">
                <div className="bg-primary p-8 sticky top-32">
                  <h3 className="font-display text-xl font-semibold text-primary-foreground mb-8">
                    Chiffres clés
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 pb-6 border-b border-primary-foreground/10">
                      <Calendar className="w-6 h-6 text-gold flex-shrink-0" />
                      <div>
                        <p className="text-primary-foreground/60 text-sm">Durée du projet</p>
                        <p className="font-display text-2xl font-bold text-primary-foreground">
                          {project.metrics.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 pb-6 border-b border-primary-foreground/10">
                      <Euro className="w-6 h-6 text-gold flex-shrink-0" />
                      <div>
                        <p className="text-primary-foreground/60 text-sm">Budget</p>
                        <p className="font-display text-2xl font-bold text-primary-foreground">
                          {project.metrics.budget}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 pb-6 border-b border-primary-foreground/10">
                      <Building2 className="w-6 h-6 text-gold flex-shrink-0" />
                      <div>
                        <p className="text-primary-foreground/60 text-sm">Type</p>
                        <p className="font-display text-2xl font-bold text-primary-foreground">
                          {project.metrics.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Ruler className="w-6 h-6 text-gold flex-shrink-0" />
                      <div>
                        <p className="text-primary-foreground/60 text-sm">Résultat livré</p>
                        <p className="font-display text-2xl font-bold text-primary-foreground">
                          {project.metrics.result}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="bg-section-light py-16 md:py-20">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <Quote className="w-12 h-12 text-gold mx-auto mb-6" />
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: project.testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-display text-xl md:text-2xl text-primary italic leading-relaxed mb-8">
                "{project.testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold text-primary text-lg">{project.testimonial.author}</p>
                <p className="text-muted-foreground">{project.testimonial.role}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary section-padding">
          <div className="container-custom text-center">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
              Lancez un projet similaire
            </h2>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
              Nos experts sont prêts à étudier votre projet et vous accompagner 
              vers la réalisation de vos ambitions immobilières.
            </p>
            <Link to="/demander-devis">
              <Button className="btn-gold rounded-none text-lg px-10 py-6">
                Demander un devis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjetDetail;

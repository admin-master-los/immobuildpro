import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowUpRight, Filter, Building2, Home, Building, CheckCircle2, Clock } from 'lucide-react';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const allProjects = [
  {
    id: 'residence-jardins-lac',
    title: 'Résidence Les Jardins du Lac',
    location: 'Lyon 6ème',
    type: 'Appartement',
    units: '48 appartements',
    image: project1,
    status: 'En cours',
    description: 'Programme résidentiel haut de gamme au cœur de Lyon avec vue sur le parc.',
  },
  {
    id: 'tour-horizon-business',
    title: 'Tour Horizon Business',
    location: 'Paris La Défense',
    type: 'Immeuble',
    units: '12 000 m²',
    image: project2,
    status: 'Livré',
    description: 'Tour de bureaux moderne avec certification HQE Excellent.',
  },
  {
    id: 'villa-prestige-cote-azur',
    title: 'Villa Prestige Côte d\'Azur',
    location: 'Nice',
    type: 'Maison',
    units: '450 m²',
    image: project3,
    status: 'Livré',
    description: 'Villa contemporaine avec piscine à débordement et vue mer panoramique.',
  },
  {
    id: 'eco-quartier-bordeaux',
    title: 'Éco-Quartier Les Chartrons',
    location: 'Bordeaux',
    type: 'Appartement',
    units: '120 logements',
    image: project1,
    status: 'En cours',
    description: 'Quartier résidentiel écologique avec espaces verts et commerces de proximité.',
  },
  {
    id: 'maison-architecte-annecy',
    title: 'Maison d\'Architecte',
    location: 'Annecy',
    type: 'Maison',
    units: '280 m²',
    image: project3,
    status: 'Livré',
    description: 'Maison individuelle design avec matériaux nobles et vue sur le lac.',
  },
  {
    id: 'centre-commercial-marseille',
    title: 'Centre Commercial Prado',
    location: 'Marseille',
    type: 'Immeuble',
    units: '25 000 m²',
    image: project2,
    status: 'Livré',
    description: 'Complexe commercial et tertiaire en plein cœur de Marseille.',
  },
];

const typeFilters = [
  { id: 'all', label: 'Tous les projets', icon: Filter },
  { id: 'Appartement', label: 'Appartements', icon: Building2 },
  { id: 'Maison', label: 'Maisons', icon: Home },
  { id: 'Immeuble', label: 'Immeubles', icon: Building },
];

const statusFilters = [
  { id: 'all', label: 'Tous' },
  { id: 'En cours', label: 'En cours' },
  { id: 'Livré', label: 'Livrés' },
];

const stats = [
  { value: '250+', label: 'Projets réalisés' },
  { value: '2.5M', label: 'm² construits' },
  { value: '15', label: 'Régions couvertes' },
  { value: '98%', label: 'Satisfaction client' },
];

const Projets = () => {
  const [activeTypeFilter, setActiveTypeFilter] = useState('all');
  const [activeStatusFilter, setActiveStatusFilter] = useState('all');

  const filteredProjects = allProjects.filter((project) => {
    const typeMatch = activeTypeFilter === 'all' || project.type === activeTypeFilter;
    const statusMatch = activeStatusFilter === 'all' || project.status === activeStatusFilter;
    return typeMatch && statusMatch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                Notre portfolio
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Nos projets immobiliers
              </h1>
              <div className="w-20 h-1 bg-gold mx-auto mb-6" />
              <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-2xl mx-auto">
                Découvrez l'ensemble de nos réalisations : résidences, bureaux, villas d'exception. 
                Chaque projet témoigne de notre engagement envers l'excellence et l'innovation.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-gold py-8">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="font-display text-3xl md:text-4xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-primary/70 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filters & Projects */}
        <section className="section-padding">
          <div className="container-custom">
            {/* Filters */}
            <div className="mb-12">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                {/* Type Filters */}
                <div className="flex flex-wrap gap-3">
                  {typeFilters.map((filter) => {
                    const Icon = filter.icon;
                    return (
                      <button
                        key={filter.id}
                        onClick={() => setActiveTypeFilter(filter.id)}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors
                          ${activeTypeFilter === filter.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-foreground hover:bg-primary/10'
                          }`}
                      >
                        <Icon className="w-4 h-4" />
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                {/* Status Filters */}
                <div className="flex gap-3">
                  {statusFilters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setActiveStatusFilter(filter.id)}
                      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors
                        ${activeStatusFilter === filter.id
                          ? 'bg-gold text-primary'
                          : 'bg-secondary text-foreground hover:bg-gold/20'
                        }`}
                    >
                      {filter.id === 'Livré' && <CheckCircle2 className="w-4 h-4" />}
                      {filter.id === 'En cours' && <Clock className="w-4 h-4" />}
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Results Count */}
              <p className="text-muted-foreground text-sm mt-6">
                {filteredProjects.length} projet{filteredProjects.length > 1 ? 's' : ''} trouvé{filteredProjects.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <Link
                  to={`/projets/${project.id}`}
                  key={project.id}
                  className="group bg-card card-hover overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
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
                      className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider flex items-center gap-1
                        ${project.status === 'En cours'
                          ? 'bg-gold text-primary'
                          : 'bg-primary text-primary-foreground'
                        }`}
                    >
                      {project.status === 'Livré' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {project.status}
                    </div>
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 bg-gold flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                        <ArrowUpRight className="w-6 h-6 text-primary" />
                      </div>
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
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
                      <span>{project.type}</span>
                      <span className="font-medium">{project.units}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-section-light section-padding">
          <div className="container-custom">
            <div className="bg-primary p-12 md:p-16 text-center">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                Vous avez un projet similaire ?
              </h2>
              <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
                Nos experts sont à votre écoute pour étudier votre projet et vous proposer 
                une solution sur-mesure adaptée à vos besoins et votre budget.
              </p>
              <Link to="/demander-devis">
                <Button className="btn-gold rounded-none text-lg px-10 py-6">
                  Demander un devis
                  <ArrowUpRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projets;

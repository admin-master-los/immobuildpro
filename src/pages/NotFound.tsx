import { useLocation, Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-section-light">
      <div className="text-center px-4">
        <div className="mb-8">
          <span className="font-display text-8xl sm:text-9xl font-bold text-primary/10">404</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary mb-4">
          Page introuvable
        </h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            className="btn-gold rounded-none"
          >
            <Link to="/">
              <Home className="mr-2 w-4 h-4" />
              Retour à l'accueil
            </Link>
          </Button>
          <Button
            variant="outline"
            className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Page précédente
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

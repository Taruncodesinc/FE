import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-2xl">
          <Heart className="w-16 h-16 text-love-rose mx-auto mb-6 opacity-50" />
          <h1 className="text-6xl font-bold text-foreground mb-4 font-playfair">
            404
          </h1>
          <p className="text-2xl text-muted-foreground mb-6">
            Oops! Page not found
          </p>
          <p className="text-lg text-muted-foreground mb-8">
            It seems the page you're looking for has moved or doesn't exist.
            Don't worry, let's get you back on track!
          </p>
          <a
            href="/"
            className="inline-block px-8 py-3 bg-love-rose text-white font-semibold rounded-lg hover:bg-love-rose/90 transition-all duration-200 shadow-lg shadow-love-rose/30"
          >
            Return to Home
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;

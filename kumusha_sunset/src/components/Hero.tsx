import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-resort.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-secondary/20 to-secondary/80" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl animate-fade-in">
          <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-primary-foreground mb-6 tracking-wide">
            EXPERIENCE AUTHENTIC
            <span className="block text-primary">AFRICAN ADVENTURE</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 font-sans max-w-2xl mx-auto">
            Discover the perfect blend of adventure and tranquility at Kumusha Garden & Resort in Ruwa, Zimbabwe
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-montserrat font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
            >
              Book Your Stay
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("activities")}
              className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground hover:bg-primary-foreground/20 text-primary-foreground font-montserrat font-bold text-lg px-8 py-6"
            >
              Explore Activities
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={40} className="text-primary-foreground cursor-pointer" onClick={() => scrollToSection("about")} />
      </div>
    </section>
  );
};

export default Hero;

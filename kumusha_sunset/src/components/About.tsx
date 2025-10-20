import { MapPin, Award, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-5xl md:text-6xl text-secondary mb-4">
            WELCOME TO KUMUSHA
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Nestled in the heart of Ruwa, Zimbabwe, Kumusha Garden & Resort offers an unforgettable escape where authentic African adventure meets serene relaxation. Experience the warmth of African hospitality while enjoying world-class activities and amenities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-8 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow animate-slide-up">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="text-primary" size={32} />
            </div>
            <h3 className="font-montserrat font-bold text-xl text-foreground mb-3">Prime Location</h3>
            <p className="text-muted-foreground">
              Located in beautiful Ruwa, Zimbabwe, easily accessible yet surrounded by natural beauty
            </p>
          </div>

          <div className="text-center p-8 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="text-primary" size={32} />
            </div>
            <h3 className="font-montserrat font-bold text-xl text-foreground mb-3">Premium Activities</h3>
            <p className="text-muted-foreground">
              Eight exciting activities including safari, zipline, quad biking, and more
            </p>
          </div>

          <div className="text-center p-8 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-primary" size={32} />
            </div>
            <h3 className="font-montserrat font-bold text-xl text-foreground mb-3">Authentic Experience</h3>
            <p className="text-muted-foreground">
              Genuine African hospitality and culture in every aspect of your stay
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

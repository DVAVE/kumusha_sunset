import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "Harare, Zimbabwe",
    rating: 5,
    text: "Kumusha Resort exceeded all our expectations! The activities were thrilling, the staff was incredibly warm, and the scenery was breathtaking. A true gem in Zimbabwe!",
  },
  {
    name: "Michael Banda",
    location: "Johannesburg, South Africa",
    rating: 5,
    text: "The perfect blend of adventure and relaxation. The game viewing was spectacular, and the zipline was unforgettable. Can't wait to return with my family!",
  },
  {
    name: "Emily Mutasa",
    location: "Bulawayo, Zimbabwe",
    rating: 5,
    text: "An authentic African experience like no other. From horse riding at sunset to the peaceful canoe trips, every moment was magical. Highly recommended!",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-background relative overflow-hidden">
      {/* African Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, hsl(var(--secondary)) 35px, hsl(var(--secondary)) 70px)`
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-5xl md:text-6xl text-secondary mb-4">
            GUEST EXPERIENCES
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear what our guests have to say about their unforgettable adventures
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="p-8 bg-card hover:shadow-xl transition-shadow animate-slide-up border-t-4 border-primary"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-primary fill-primary" size={20} />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="border-t pt-4">
                <p className="font-montserrat font-bold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import { Binoculars, Wind, Waves, Bike, Target, Zap, Droplets, Mountain } from "lucide-react";
import { Card } from "@/components/ui/card";
import gameViewing from "@/assets/game-viewing.jpg";
import horseRiding from "@/assets/horse-riding.jpg";
import skywalk from "@/assets/skywalk.jpg";
import canoe from "@/assets/canoe.jpg";
import quadBike from "@/assets/quad-bike.jpg";
import paintball from "@/assets/paintball.jpg";
import zipline from "@/assets/zipline.jpg";
import waterball from "@/assets/waterball.jpg";

const activities = [
  {
    title: "Game Viewing",
    description: "Experience authentic African safari with wildlife viewing in their natural habitat",
    image: gameViewing,
    icon: Binoculars,
  },
  {
    title: "Horse Riding",
    description: "Explore scenic trails on horseback through breathtaking African landscapes",
    image: horseRiding,
    icon: Wind,
  },
  {
    title: "Skywalk",
    description: "Walk high above the ground on our thrilling skywalk for panoramic views",
    image: skywalk,
    icon: Mountain,
  },
  {
    title: "Canoe",
    description: "Peaceful canoeing experience on calm waters surrounded by nature",
    image: canoe,
    icon: Waves,
  },
  {
    title: "Quad Bike",
    description: "Get your adrenaline pumping with exciting quad bike adventures",
    image: quadBike,
    icon: Bike,
  },
  {
    title: "Paintball",
    description: "Team-building fun with action-packed paintball battles",
    image: paintball,
    icon: Target,
  },
  {
    title: "Zipline",
    description: "Soar through the air on our exhilarating zipline course",
    image: zipline,
    icon: Zap,
  },
  {
    title: "Waterball",
    description: "Unique water fun inside giant inflatable waterball spheres",
    image: waterball,
    icon: Droplets,
  },
];

const Activities = () => {
  return (
    <section id="activities" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-5xl md:text-6xl text-secondary mb-4">
            ADVENTURE AWAITS
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from eight exciting activities that blend African adventure with unforgettable experiences
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {activities.map((activity, index) => {
            const IconComponent = activity.icon;
            return (
              <Card
                key={activity.title}
                className="group overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 animate-scale-in border-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent opacity-100 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute top-4 right-4 bg-primary/90 p-3 rounded-full">
                    <IconComponent className="text-primary-foreground" size={24} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-bebas text-3xl text-primary-foreground mb-2">
                      {activity.title}
                    </h3>
                    <p className="text-primary-foreground/90 text-sm font-sans opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Activities;

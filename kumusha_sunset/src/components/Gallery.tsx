import gameViewing from "@/assets/game-viewing.jpg";
import horseRiding from "@/assets/horse-riding.jpg";
import skywalk from "@/assets/skywalk.jpg";
import canoe from "@/assets/canoe.jpg";
import quadBike from "@/assets/quad-bike.jpg";
import paintball from "@/assets/paintball.jpg";

const Gallery = () => {
  const images = [
    { src: gameViewing, alt: "Safari Game Viewing Experience" },
    { src: horseRiding, alt: "Horse Riding Through Scenic Trails" },
    { src: skywalk, alt: "Thrilling Skywalk Adventure" },
    { src: canoe, alt: "Peaceful Canoeing on Calm Waters" },
    { src: quadBike, alt: "Exciting Quad Bike Adventure" },
    { src: paintball, alt: "Action-Packed Paintball" },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-5xl md:text-6xl text-secondary mb-4">
            GALLERY
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Glimpse into the unforgettable moments and breathtaking views at Kumusha
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-primary-foreground font-montserrat font-semibold text-center px-4">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

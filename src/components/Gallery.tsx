import { Card } from '@/components/ui/card';
import development1 from '@/assets/development-1.jpg';
import communityMeeting from '@/assets/community-meeting.jpg';
import solarProject from '@/assets/solar-project.jpg';

const Gallery = () => {
  const galleryImages = [
    {
      src: development1,
      title: "Infrastructure Development",
      description: "Modern road and street lighting project completed in 2024"
    },
    {
      src: communityMeeting,
      title: "Community Meeting",
      description: "Monthly Gram Sabha meeting with village residents"
    },
    {
      src: solarProject,
      title: "Solar Energy Initiative",
      description: "Renewable energy project providing clean power to the village"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Photo Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Glimpses of our development projects and community activities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <Card key={index} className="overflow-hidden group cursor-pointer border-none shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-semibold mb-2">{image.title}</h3>
                  <p className="text-sm opacity-90">{image.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Want to see more photos? Visit our social media pages for regular updates.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
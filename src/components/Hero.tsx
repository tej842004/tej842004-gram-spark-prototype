import panchayatBuilding from "@/assets/panchayat-building.jpg";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={panchayatBuilding}
          alt="Panchayat Building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-up">
          Gram Panchayat
          <span className="block text-accent mt-2">Vidyanagar</span>
        </h1>

        <p
          className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Empowering Rural Communities Through Democratic Governance
        </p>

        <p
          className="text-lg mb-12 opacity-80 max-w-2xl mx-auto animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          Building a stronger tomorrow through inclusive development,
          transparency, and community participation in local governance.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <Button
            onClick={() => scrollToSection("#about")}
            size="lg"
            className="bg-accent hover:bg-accent-hover text-accent-foreground font-semibold px-8 py-3 text-lg"
          >
            Learn More
          </Button>
          <Button
            onClick={() => scrollToSection("#contact")}
            variant="outline"
            size="lg"
            className="border-white text-black hover:bg-white hover:text-primary font-semibold px-8 py-3 text-lg"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

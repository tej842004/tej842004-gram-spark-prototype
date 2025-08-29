import { Card, CardContent } from '@/components/ui/card';
import { Users, Building, Leaf, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Community Focused",
      description: "Serving over 5,000 residents with dedication and transparency in all our initiatives."
    },
    {
      icon: <Building className="h-8 w-8 text-primary" />,
      title: "Infrastructure Development",
      description: "Continuous development of roads, water supply, sanitation, and public facilities."
    },
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "Sustainable Growth",
      description: "Promoting eco-friendly practices and renewable energy solutions for our village."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Social Welfare",
      description: "Healthcare, education, and welfare programs for all sections of our community."
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Our Panchayat
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Gram Panchayat Vidyanagar has been at the forefront of rural development, 
            ensuring democratic governance and inclusive growth for all our residents.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To create a model village that combines traditional values with modern development, 
              ensuring every citizen has access to quality services, opportunities for growth, 
              and a voice in local governance.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in transparent administration, community participation, and sustainable 
              development that preserves our environment while improving quality of life.
            </p>
            
            <div className="pt-4">
              <h4 className="text-xl font-semibold text-foreground mb-4">Key Achievements</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  100% household water supply coverage
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Solar street lighting across all main roads
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Digital literacy program for 500+ residents
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Waste management system implementation
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
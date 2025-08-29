import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail } from 'lucide-react';
import sarpanchImage from '@/assets/sarpanch.jpg';
import secretaryImage from '@/assets/secretary.jpg';
import member1Image from '@/assets/member-1.jpg';

const Members = () => {
  // Mock API data - In real app, this would come from /api/members
  const panchayatMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Sarpanch",
      photo: sarpanchImage,
      phone: "+91 98765 43210",
      email: "sarpanch@vidyanagar.gov.in",
      experience: "8 years",
      description: "Leading the village development initiatives with focus on infrastructure and education."
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Secretary",
      photo: secretaryImage,
      phone: "+91 98765 43211",
      email: "secretary@vidyanagar.gov.in",
      experience: "5 years",
      description: "Managing administrative affairs and coordinating government schemes implementation."
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Ward Member",
      photo: member1Image,
      phone: "+91 98765 43212",
      email: "ward1@vidyanagar.gov.in",
      experience: "3 years",
      description: "Representing Ward 1 and focusing on water supply and sanitation projects."
    }
  ];

  return (
    <section id="members" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Panchayat Members
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Meet our dedicated team working towards the development and welfare of our village
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {panchayatMembers.map((member, index) => (
            <Card key={member.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge className={
                    member.role === 'Sarpanch' ? 'bg-primary text-primary-foreground' :
                    member.role === 'Secretary' ? 'bg-accent text-accent-foreground' :
                    'bg-secondary text-secondary-foreground'
                  }>
                    {member.role}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {member.name}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {member.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="font-medium text-foreground">Experience:</span>
                    <span className="text-muted-foreground">{member.experience}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <Phone className="h-4 w-4" />
                      <a href={`tel:${member.phone}`}>{member.phone}</a>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <Mail className="h-4 w-4" />
                      <a href={`mailto:${member.email}`}>{member.email}</a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            For official matters, please contact the Panchayat office during working hours: 
            <span className="font-medium"> Monday to Friday, 9:00 AM to 5:00 PM</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Members;
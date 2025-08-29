import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock } from 'lucide-react';

const News = () => {
  // Mock API data - In real app, this would come from /api/news
  const newsUpdates = [
    {
      id: 1,
      title: "New Water Supply Project Inaugurated",
      excerpt: "A modern water supply system has been successfully installed, providing 24/7 clean water access to all households in the village.",
      date: "2024-03-15",
      category: "Infrastructure",
      readTime: "3 min read",
      featured: true
    },
    {
      id: 2,
      title: "Digital Literacy Program Launch",
      excerpt: "Free computer training sessions for villagers aged 18-60 will commence from April 1st, 2024. Registration is now open at the Panchayat office.",
      date: "2024-03-10",
      category: "Education",
      readTime: "2 min read",
      featured: false
    },
    {
      id: 3,
      title: "Solar Street Lighting Installation Complete",
      excerpt: "All major roads and public spaces now have solar-powered LED lighting, making our village safer and more energy efficient.",
      date: "2024-03-05",
      category: "Environment",
      readTime: "2 min read",
      featured: false
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="news" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Latest News & Updates
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay informed about our latest development projects and community initiatives
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {newsUpdates.map((news, index) => (
            <Card key={news.id} className={`overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
              news.featured ? 'lg:col-span-2 lg:row-span-1' : ''
            }`}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant={news.category === 'Infrastructure' ? 'default' : 
                                 news.category === 'Education' ? 'secondary' : 'outline'}>
                    {news.category}
                  </Badge>
                  {news.featured && (
                    <Badge className="bg-accent text-accent-foreground">Featured</Badge>
                  )}
                </div>
                
                <h3 className={`font-bold text-foreground leading-tight ${
                  news.featured ? 'text-2xl' : 'text-xl'
                }`}>
                  {news.title}
                </h3>
              </CardHeader>
              
              <CardContent>
                <p className={`text-muted-foreground mb-4 leading-relaxed ${
                  news.featured ? 'text-lg' : ''
                }`}>
                  {news.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(news.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{news.readTime}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            For more updates and announcements, follow us on social media
          </p>
        </div>
      </div>
    </section>
  );
};

export default News;
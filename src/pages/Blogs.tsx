import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight, BookOpen, Lightbulb } from 'lucide-react';

const Blogs = () => {
  const blogPosts = [
    {
      title: "Getting Started with YOLOv5 Object Detection in Robotics",
      excerpt: "A comprehensive guide to implementing YOLOv5 for real-time object detection in robotic applications, including dataset preparation and model optimization techniques.",
      category: "Machine Learning",
      tags: ["YOLOv5", "Computer Vision", "Robotics", "Python"],
      publishDate: "2024-08-15",
      readTime: "8 min read",
      featured: true
    },
    {
      title: "ROS Noetic: Building Your First Autonomous Robot",
      excerpt: "Learn how to set up ROS Noetic and create your first autonomous robot with navigation capabilities, sensor integration, and path planning.",
      category: "Robotics",
      tags: ["ROS", "Autonomous Systems", "Navigation", "SLAM"],
      publishDate: "2024-07-20",
      readTime: "12 min read",
      featured: false
    },
    {
      title: "Arduino vs ESP32: Choosing the Right Microcontroller",
      excerpt: "Detailed comparison of Arduino and ESP32 microcontrollers for embedded projects, covering performance, connectivity, and use case scenarios.",
      category: "Embedded Systems",
      tags: ["Arduino", "ESP32", "Microcontrollers", "IoT"],
      publishDate: "2024-06-10",
      readTime: "6 min read",
      featured: false
    },
    {
      title: "Flutter for Healthcare: Building Medical Apps",
      excerpt: "Best practices for developing healthcare applications using Flutter, including security considerations, UI/UX design patterns, and compliance requirements.",
      category: "Mobile Development",
      tags: ["Flutter", "Healthcare", "Mobile Apps", "UI/UX"],
      publishDate: "2024-05-25",
      readTime: "10 min read",
      featured: false
    },
    {
      title: "SLAM Mapping with YDLIDAR: A Practical Guide",
      excerpt: "Hands-on tutorial for implementing SLAM (Simultaneous Localization and Mapping) using YDLIDAR sensors for autonomous navigation systems.",
      category: "Robotics",
      tags: ["SLAM", "YDLIDAR", "Mapping", "Autonomous Navigation"],
      publishDate: "2024-04-18",
      readTime: "14 min read",
      featured: true
    },
    {
      title: "Optimizing WordPress Performance: Developer's Perspective",
      excerpt: "Technical insights into WordPress optimization techniques, including caching strategies, database optimization, and performance monitoring.",
      category: "Web Development",
      tags: ["WordPress", "Performance", "Optimization", "Web Development"],
      publishDate: "2024-03-30",
      readTime: "7 min read",
      featured: false
    }
  ];

  const categories = ["All", "Machine Learning", "Robotics", "Embedded Systems", "Mobile Development", "Web Development"];
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Machine Learning':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Robotics':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Embedded Systems':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Mobile Development':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Web Development':
        return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Technical Blogs
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Sharing knowledge and experiences in electronics, robotics, and software development
          </p>
        </div>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "glow-effect" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Posts */}
        {selectedCategory === "All" && featuredPosts.length > 0 && (
          <div className="max-w-6xl mx-auto mb-16">
            <h2 className="text-2xl font-bold mb-8 flex items-center">
              <Lightbulb className="mr-3 w-6 h-6 text-primary" />
              Featured Articles
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <Card key={index} className="card-hover border-primary/30 h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={getCategoryColor(post.category)}>
                        {post.category}
                      </Badge>
                      <Badge variant="outline" className="border-primary/50 text-primary">
                        Featured
                      </Badge>
                    </div>
                    <CardTitle className="text-xl leading-tight mb-3">
                      {post.title}
                    </CardTitle>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="mr-1 w-4 h-4" />
                        {formatDate(post.publishDate)}
                      </span>
                      <span className="flex items-center">
                        <Clock className="mr-1 w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs bg-primary/10 text-primary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full mt-4">
                      Read Full Article
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div className="max-w-6xl mx-auto">
          {selectedCategory !== "All" && (
            <h2 className="text-2xl font-bold mb-8 flex items-center">
              <BookOpen className="mr-3 w-6 h-6 text-primary" />
              {selectedCategory} Articles
            </h2>
          )}
          {selectedCategory === "All" && (
            <h2 className="text-2xl font-bold mb-8 flex items-center">
              <BookOpen className="mr-3 w-6 h-6 text-primary" />
              Latest Articles
            </h2>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <Card key={index} className="card-hover h-full flex flex-col">
                <CardHeader>
                  <Badge className={`${getCategoryColor(post.category)} self-start mb-3`}>
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg leading-tight mb-3">
                    {post.title}
                  </CardTitle>
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Calendar className="mr-1 w-3 h-3" />
                      {formatDate(post.publishDate)}
                    </span>
                    <span className="flex items-center">
                      <Clock className="mr-1 w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs bg-primary/10 text-primary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-auto">
                    Read More
                    <ArrowRight className="ml-2 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="card-hover bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">More Content Coming Soon!</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm constantly working on new articles covering the latest in electronics, 
                robotics, and software development. Subscribe to stay updated with my latest insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="glow-effect">
                  Subscribe to Updates
                </Button>
                <Button variant="outline" size="lg">
                  Suggest a Topic
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
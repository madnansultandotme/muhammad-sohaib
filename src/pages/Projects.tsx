import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Calendar, Award } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Disaster Management Robot",
      category: "Final Year Project",
      period: "Dec 2023 - Sep 2024",
      location: "AITeC, National Centre For Physics",
      description: "Advanced robotics project combining deep learning and ROS for autonomous disaster response operations. Features real-time object detection using YOLOv5 and autonomous navigation capabilities.",
      longDescription: "This collaborative final year project represents the culmination of my undergraduate studies, combining cutting-edge deep learning techniques with robotics. The system uses YOLOv5 for real-time object detection to identify survivors, obstacles, and hazards in disaster scenarios.",
      technologies: ["YOLOv5", "ROS Noetic", "Python", "Computer Vision", "YDLIDAR", "PID Control", "Custom Dataset"],
      features: [
        "Real-time object detection and classification",
        "Autonomous navigation with obstacle avoidance",
        "3D mapping using YDLIDAR technology",
        "Custom dataset preparation and image labeling",
        "PID motor control integration",
        "Visual sensor integration with camera systems"
      ],
      impact: "Designed for search and rescue operations in disaster-affected areas",
      github: "#",
      demo: "#",
      type: "featured"
    },
    {
      title: "Arduino Obstacle Avoidance Vehicle",
      category: "Internship Project",
      period: "Sep 2024 - Present",
      location: "AITeC, National Centre For Physics",
      description: "Smart autonomous vehicle using Arduino with advanced sensor integration for real-time obstacle detection and avoidance in dynamic environments.",
      technologies: ["Arduino", "Ultrasonic Sensors", "C++", "Motor Control", "PWM", "Embedded Systems"],
      features: [
        "Real-time obstacle detection",
        "Autonomous path planning",
        "Speed control and motor management",
        "Sensor fusion techniques"
      ],
      impact: "Foundation for autonomous vehicle technologies",
      github: "#",
      demo: "#",
      type: "current"
    },
    {
      title: "Flutter Medical Applications",
      category: "Freelance Development",
      period: "Dec 2023 - Present",
      location: "Fiverr Platform",
      description: "Cross-platform mobile applications focused on healthcare solutions, featuring intuitive user interfaces and robust functionality for medical professionals and patients.",
      technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "Material Design", "Healthcare APIs"],
      features: [
        "Patient management systems",
        "Appointment scheduling",
        "Medical records management",
        "Cross-platform compatibility",
        "Secure data handling"
      ],
      impact: "Improving healthcare accessibility through mobile technology",
      github: "#",
      demo: "#",
      type: "ongoing"
    },
    {
      title: "eCommerce Mobile Applications",
      category: "Client Projects",
      period: "2023 - Present",
      location: "Various Clients",
      description: "Full-featured eCommerce applications with modern UI/UX, payment integration, and inventory management systems built using Flutter framework.",
      technologies: ["Flutter", "Dart", "Payment Gateways", "Firebase", "REST APIs", "State Management"],
      features: [
        "Product catalog and search",
        "Shopping cart and checkout",
        "Payment gateway integration",
        "User authentication",
        "Order tracking system"
      ],
      impact: "Enabling businesses to reach mobile customers effectively",
      github: "#",
      demo: "#",
      type: "commercial"
    },
    {
      title: "Navigation Applications",
      category: "Mobile Development",
      period: "2023 - Present",
      location: "Independent Development",
      description: "GPS-based navigation applications with real-time routing, location services, and user-friendly interfaces for various platforms and use cases.",
      technologies: ["Flutter", "Google Maps API", "GPS", "Location Services", "Real-time Data", "UI/UX Design"],
      features: [
        "Real-time GPS navigation",
        "Route optimization",
        "Offline map support",
        "Location sharing",
        "Custom waypoints"
      ],
      impact: "Enhancing mobility and navigation experience",
      github: "#",
      demo: "#",
      type: "mobile"
    },
    {
      title: "WordPress Website Development",
      category: "Web Development",
      period: "May 2020 - Present",
      location: "Atom Webz",
      description: "Professional websites using WordPress and Elementor, focusing on performance optimization, responsive design, and enhanced user experience.",
      technologies: ["WordPress", "Elementor", "PHP", "CSS", "JavaScript", "Performance Optimization"],
      features: [
        "Custom theme development",
        "Plugin customization",
        "Performance optimization",
        "SEO implementation",
        "Responsive design"
      ],
      impact: "Helping businesses establish strong online presence",
      github: "#",
      demo: "#",
      type: "web"
    }
  ];

  const getProjectTypeColor = (type: string) => {
    switch (type) {
      case 'featured':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'current':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'ongoing':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'commercial':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'mobile':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'web':
        return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getProjectTypeLabel = (type: string) => {
    switch (type) {
      case 'featured':
        return 'Featured Project';
      case 'current':
        return 'Current Work';
      case 'ongoing':
        return 'Ongoing';
      case 'commercial':
        return 'Commercial';
      case 'mobile':
        return 'Mobile App';
      case 'web':
        return 'Web Development';
      default:
        return 'Project';
    }
  };

  const featuredProject = projects.find(p => p.type === 'featured');
  const otherProjects = projects.filter(p => p.type !== 'featured');

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            My Projects
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A collection of my work in robotics, mobile development, and embedded systems
          </p>
        </div>

        {/* Featured Project */}
        {featuredProject && (
          <div className="max-w-6xl mx-auto mb-16">
            <h2 className="text-2xl font-bold mb-8 flex items-center">
              <Award className="mr-3 w-6 h-6 text-primary" />
              Featured Project
            </h2>
            <Card className="card-hover border-primary/30">
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <CardTitle className="text-2xl mb-2">{featuredProject.title}</CardTitle>
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="mr-1 w-4 h-4" />
                        {featuredProject.period}
                      </span>
                      <span>{featuredProject.location}</span>
                    </div>
                  </div>
                  <Badge className={getProjectTypeColor(featuredProject.type)}>
                    {getProjectTypeLabel(featuredProject.type)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {featuredProject.longDescription}
                </p>
                
                <div>
                  <h4 className="font-semibold mb-3">Key Features:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {featuredProject.features?.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.technologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="border-primary/50 text-primary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4 pt-4">
                  <Button size="sm" className="glow-effect">
                    <ExternalLink className="mr-2 w-4 h-4" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <Github className="mr-2 w-4 h-4" />
                    Source Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Other Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card key={index} className="card-hover h-full flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg leading-tight">{project.title}</CardTitle>
                    <Badge className={`${getProjectTypeColor(project.type)} text-xs`}>
                      {getProjectTypeLabel(project.type)}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{project.category}</p>
                    <p className="flex items-center">
                      <Calendar className="mr-1 w-3 h-3" />
                      {project.period}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  {project.features && (
                    <div>
                      <h5 className="font-medium mb-2 text-sm">Key Features:</h5>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <span className="text-xs text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h5 className="font-medium mb-2 text-sm">Technologies:</h5>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs bg-primary/10 text-primary">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="secondary" className="text-xs bg-muted">
                          +{project.technologies.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1 text-xs">
                      <ExternalLink className="mr-1 w-3 h-3" />
                      View
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1 text-xs">
                      <Github className="mr-1 w-3 h-3" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <Card className="card-hover bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Interested in Collaboration?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm always open to working on exciting projects in robotics, embedded systems, 
                and mobile development. Let's create something amazing together!
              </p>
              <Button size="lg" className="glow-effect">
                <ExternalLink className="mr-2 w-5 h-5" />
                Get In Touch
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Projects;

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import profile from '../assets/images/sohaib-ele.jpg';

const Home = () => {
  const quickProjects = [
    {
      title: "Disaster Management Robot",
      description: "YOLOv5 object detection with ROS Noetic for autonomous disaster response operations.",
      tech: ["YOLOv5", "ROS Noetic", "Python", "Computer Vision"]
    },
    {
      title: "Arduino Obstacle Avoidance Vehicle",
      description: "Smart vehicle with sensor integration and motor control for autonomous navigation.",
      tech: ["Arduino", "Sensors", "C++", "Motor Control"]
    },
    {
      title: "Flutter Medical Applications",
      description: "Cross-platform medical apps with focus on user experience and functionality.",
      tech: ["Flutter", "Dart", "Mobile Development", "Healthcare"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center tech-grid-bg overflow-hidden">
        <div className="container mx-auto px-6 z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Profile Image */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img 
                  src={profile} 
                  alt="Muhammad Sohaib - Electronics Engineer"
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary/30 shadow-lg object-cover"
                />
                <div className="absolute inset-0 rounded-full border-4 border-primary/50 animate-pulse"></div>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-6 mb-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Hi, I'm{' '}
                <span className="text-gradient">
                  Muhammad Sohaib
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-medium">
                Electronics Engineering Student
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Passionate about leveraging technology to design innovative solutions in automation, 
                embedded systems, and software development. Specialized in robotics, deep learning, 
                and control systems.
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button asChild size="lg" className="glow-effect">
                <Link to="/projects">
                  View My Projects
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/50 hover:bg-primary/10">
                <Link to="/contact">
                  Get In Touch
                </Link>
              </Button>
              <Button variant="secondary" size="lg" className="group">
                <Download className="mr-2 w-4 h-4 group-hover:animate-bounce" />
                Download CV
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3.7</div>
                <div className="text-sm text-muted-foreground">CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">2024</div>
                <div className="text-sm text-muted-foreground">Graduate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 border border-primary/30 rounded-full float-animation" style={{animationDelay: '0s'}} />
        <div className="absolute top-40 right-20 w-12 h-12 border border-primary/20 rounded-lg float-animation" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-40 left-20 w-16 h-16 border border-primary/25 rounded-full float-animation" style={{animationDelay: '4s'}} />
      </section>

      {/* Recent Work Preview */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Here are some highlights from my latest projects in robotics, machine learning, and embedded systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {quickProjects.map((project, index) => (
              <Card key={index} className="card-hover bg-gradient-to-br from-card to-card/50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80">
                    Learn More
                    <ExternalLink className="ml-1 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
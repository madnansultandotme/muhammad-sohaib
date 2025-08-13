import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Award, Target } from 'lucide-react';

const About = () => {
  const milestones = [
    {
      year: "2024",
      title: "Graduated with BS Electronics",
      description: "Completed degree from Quaid-e-Azam University with CGPA 3.7",
      icon: Award
    },
    {
      year: "2024",
      title: "AITeC Internship",
      description: "Currently interning at National Centre For Physics, working on robotics and ML",
      icon: Target
    },
    {
      year: "2023",
      title: "Prime Minister Laptop Scheme",
      description: "Awarded laptop based on academic merit and performance",
      icon: Award
    },
    {
      year: "2018",
      title: "Basketball Color Award",
      description: "Recognized as overall best player at Cadet College Swat",
      icon: Award
    }
  ];

  const interests = [
    "Circuit Design & VLSI",
    "Embedded Systems",
    "Robotics & Automation",
    "Deep Learning & Computer Vision",
    "IoT Development",
    "Mobile App Development",
    "Control Systems",
    "Signal Processing"
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            About Me
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Passionate Electronics Engineer with expertise in programming, robotics, and control systems
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Personal Info Card */}
          <div className="lg:col-span-2 space-y-8">
            {/* Journey Section */}
            <Card className="card-hover">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Target className="mr-3 w-6 h-6 text-primary" />
                  My Journey
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I am a recent graduate in Electronics from Quaid-e-Azam University with a strong foundation in 
                    programming, robotics, and control systems. My journey into electronics began with a fascination 
                    for how technology can solve real-world problems.
                  </p>
                  <p>
                    Throughout my academic career, I've developed proficiency in Python, C++, and Flutter application 
                    development, with hands-on experience in ROS (Robot Operating System). I'm passionate about 
                    leveraging technology to design innovative solutions in automation, embedded systems, and 
                    software development.
                  </p>
                  <p>
                    My expertise spans from microcontroller programming with Arduino, ESP32, and STM32 to advanced 
                    deep learning techniques including YOLOv5 for object detection. I've worked extensively with 
                    embedded systems like Jetson Xavier, Jetson Nano, and Raspberry Pi 4.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Education Section */}
            <Card className="card-hover">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Award className="mr-3 w-6 h-6 text-primary" />
                  Education
                </h2>
                <div className="border-l-2 border-primary/30 pl-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Bachelor of Sciences in Electronics
                    </h3>
                    <p className="text-primary font-medium">Quaid-e-Azam University, Islamabad</p>
                    <div className="flex items-center text-muted-foreground mt-2 space-x-4">
                      <span className="flex items-center">
                        <Calendar className="mr-1 w-4 h-4" />
                        2020 - 2024
                      </span>
                      <span className="flex items-center">
                        <MapPin className="mr-1 w-4 h-4" />
                        Islamabad, Pakistan
                      </span>
                    </div>
                    <p className="mt-3 text-muted-foreground">
                      <strong>CGPA:</strong> 3.7/4.0
                    </p>
                    <p className="mt-2 text-muted-foreground">
                      <strong>Final Year Project:</strong> Disaster Management Robot Using YOLOv5 
                      For Object Detection and ROS Noetic For Robot Operations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Personal Details */}
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Personal Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Date of Birth:</span>
                    <p className="font-medium">March 23, 2001</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Nationality:</span>
                    <p className="font-medium">Pakistani</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <p className="font-medium">Mardan, Pakistan</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Languages:</span>
                    <div className="space-y-1 mt-1">
                      <p className="font-medium">Pashto (Native)</p>
                      <p className="font-medium">Urdu (C2)</p>
                      <p className="font-medium">English (C1)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Areas of Interest</h3>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-primary/10 text-primary border-primary/20"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hobbies */}
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Hobbies & Interests</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium">Traveling</p>
                      <p className="text-sm text-muted-foreground">Exploring new cultures and destinations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium">Cricket</p>
                      <p className="text-sm text-muted-foreground">Strategic gameplay and competition</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium">Hiking</p>
                      <p className="text-sm text-muted-foreground">Nature adventures and mountain treks</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Timeline & Achievements</h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-semibold">{milestone.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
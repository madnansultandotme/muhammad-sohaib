import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Code, 
  Cpu, 
  Smartphone, 
  Wrench, 
  Brain, 
  Users, 
  MessageSquare, 
  Target,
  Lightbulb,
  Cog
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Python", level: 90 },
        { name: "C++", level: 85 },
        { name: "C#", level: 75 },
        { name: "Dart (Flutter)", level: 80 },
        { name: "MATLAB/Simulink", level: 85 }
      ]
    },
    {
      title: "Hardware & Embedded Systems",
      icon: Cpu,
      skills: [
        { name: "Arduino", level: 95 },
        { name: "ESP32", level: 85 },
        { name: "STM32", level: 80 },
        { name: "Raspberry Pi", level: 90 },
        { name: "Jetson Xavier/Nano", level: 85 }
      ]
    },
    {
      title: "Software Development",
      icon: Smartphone,
      skills: [
        { name: "Flutter Development", level: 85 },
        { name: "ROS (Robot Operating System)", level: 80 },
        { name: "OpenCV", level: 75 },
        { name: "WordPress & Elementor", level: 90 },
        { name: "Web Development", level: 80 }
      ]
    },
    {
      title: "Tools & Frameworks",
      icon: Wrench,
      skills: [
        { name: "YOLOv5 Object Detection", level: 85 },
        { name: "YDLIDAR & SLAM", level: 80 },
        { name: "Google Analytics", level: 75 },
        { name: "KiCAD/PCB Design", level: 70 },
        { name: "FreeRTOS", level: 75 }
      ]
    }
  ];

  const softSkills = [
    {
      name: "Communication",
      icon: MessageSquare,
      description: "Strong verbal and written communication skills developed through education at top university"
    },
    {
      name: "Teamwork",
      icon: Users,
      description: "Effective collaborator, contributing to group projects and achieving team goals"
    },
    {
      name: "Problem Solving",
      icon: Brain,
      description: "Critical thinking abilities to analyze complex issues and find effective solutions"
    },
    {
      name: "Project Management",
      icon: Target,
      description: "Experience managing multiple projects from conception to completion"
    },
    {
      name: "Innovation",
      icon: Lightbulb,
      description: "Creative approach to developing innovative solutions in automation and embedded systems"
    },
    {
      name: "Adaptability",
      icon: Cog,
      description: "Quick learner who adapts to new technologies and changing project requirements"
    }
  ];

  const operatingSystems = ["FreeRTOS", "Linux", "Windows"];
  const currentlyLearning = ["Machine Learning", "VLSI Design", "Advanced Control Systems", "Blockchain Technology"];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Technical Skills
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A comprehensive overview of my technical expertise and professional capabilities
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="card-hover h-full">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <span>{category.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress 
                        value={skill.level} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Operating Systems */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="card-hover">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Cog className="w-6 h-6 text-primary" />
                </div>
                <span>Operating Systems</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {operatingSystems.map((os, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-base"
                  >
                    {os}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Soft Skills */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Professional Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <Card key={index} className="card-hover text-center">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {skill.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Currently Learning */}
        <div className="max-w-4xl mx-auto">
          <Card className="card-hover">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <span>Currently Learning</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                I'm always expanding my skillset. Here are the areas I'm currently focusing on:
              </p>
              <div className="flex flex-wrap gap-3">
                {currentlyLearning.map((item, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="border-primary/50 text-primary hover:bg-primary/10 px-4 py-2 text-base"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Skills;
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle, 
  Github, 
  Linkedin, 
  Download,
  Send,
  User,
  MessageSquare
} from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "muhammadsohaibkhan4551@gmail.com",
      link: "mailto:muhammadsohaibkhan4551@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 310 989 3195",
      link: "tel:+923109893195"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+92 312 913 1662",
      link: "https://wa.me/923129131662"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Mardan, Pakistan",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      value: "isupercoder401",
      link: "https://github.com/isupercoder401",
      description: "Check out my code repositories and open source contributions"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Muhammad Sohaib",
      link: "https://www.linkedin.com/in/muhammad-sohaib-007671327/",
      description: "Connect with me professionally and view my career journey"
    }
  ];

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Let's discuss opportunities in electronics, robotics, or software development
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Send className="w-6 h-6 text-primary" />
                  </div>
                  <span>Send Me a Message</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Full Name</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>Email Address</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Subject</span>
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="What would you like to discuss?"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project, collaboration idea, or any questions you have..."
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full glow-effect">
                    <Send className="mr-2 w-5 h-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information Sidebar */}
          <div className="space-y-6">
            {/* Direct Contact */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors group"
                    >
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{info.label}</p>
                        <p className="text-sm text-muted-foreground">{info.value}</p>
                      </div>
                    </a>
                  );
                })}
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle>Connect With Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{social.label}</p>
                          <p className="text-sm text-primary">{social.value}</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{social.description}</p>
                    </a>
                  );
                })}
              </CardContent>
            </Card>

            {/* Download CV */}
            <Card className="card-hover bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-3">Download My Resume</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get a detailed overview of my experience, education, and skills.
                </p>
                <Button className="w-full glow-effect">
                  <Download className="mr-2 w-4 h-4" />
                  Download CV
                </Button>
              </CardContent>
            </Card>

            {/* Availability Status */}
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <h3 className="font-semibold">Currently Available</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  I'm open to new opportunities in robotics, embedded systems, 
                  and software development. Let's build something amazing together!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Response Time Notice */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <p className="text-muted-foreground">
                <strong>Response Time:</strong> I typically respond to messages within 24 hours. 
                For urgent matters, feel free to reach out via WhatsApp or phone.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
import React, { useState } from 'react';
import { Users, BookOpen, Briefcase, Award, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';

const Wire = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Welcome to WIRE!",
      description: "We'll send you information about upcoming events and opportunities.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      experience: ''
    });
  };

  const pillars = [
    {
      icon: <BookOpen className="h-12 w-12" />,
      title: 'Education',
      description: 'Comprehensive training programs on real estate fundamentals, market trends, and professional skills'
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: 'Empowerment',
      description: 'Building confidence and leadership skills to help women excel in the real estate industry'
    },
    {
      icon: <Briefcase className="h-12 w-12" />,
      title: 'Opportunity',
      description: 'Creating pathways for women to build successful careers and businesses in real estate'
    }
  ];

  const events = [
    {
      title: '1st Event: The Seed of WIRE',
      description: 'Started with 15-20 women in an informal meetup, focusing on real estate basics',
      year: '2018'
    },
    {
      title: '2nd Event: First Spark of Growth',
      description: 'Women\'s Day special gathering with deeper conversations and knowledge exchange',
      year: '2019'
    },
    {
      title: '3rd Event: Rise of a Community',
      description: 'Over 200 women connected, sharing success stories and building a movement',
      year: '2020+'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">WIRE</h1>
          <p className="text-2xl md:text-3xl mb-4">Women in Real Estate</p>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Empowering women through education, opportunity, and community in the real estate industry
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What is WIRE?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              WIRE (Women in Real Estate) is more than a platform — it's a movement. Born from the realization that women bring invaluable perspectives to real estate, WIRE creates space for women to learn, earn, and grow in this dynamic industry.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From understanding the basics like 7/12 extracts to building successful careers as channel partners, WIRE has evolved into a thriving community of empowered women shaping the future of real estate.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Three Pillars of WIRE</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-600">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-gray-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The WIRE Journey</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From a small gathering to a powerful movement
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {events.map((event, index) => (
              <div key={index} className="relative pl-8 border-l-4 border-purple-600">
                <div className="absolute -left-3 top-0 w-6 h-6 bg-purple-600 rounded-full" />
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-purple-600 font-bold mb-2">{event.year}</div>
                  <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Impact</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: <Users className="h-8 w-8" />, value: '200+', label: 'Women Empowered' },
              { icon: <TrendingUp className="h-8 w-8" />, value: '42%', label: 'Women in Team' },
              { icon: <Award className="h-8 w-8" />, value: '15+', label: 'Success Stories' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-purple-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join WIRE */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Join WIRE Today</h2>
            <p className="text-xl text-white/90">
              Be part of a community that's redefining women's role in real estate
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-white">Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="bg-white"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-white">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                  className="bg-white"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-white">Phone *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="bg-white"
                />
              </div>

              <div>
                <Label htmlFor="experience" className="text-white">Real Estate Experience</Label>
                <Input
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Beginner / Intermediate / Experienced"
                  className="bg-white"
                />
              </div>

              <Button type="submit" size="lg" className="w-full" variant="secondary">
                Join WIRE Community
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Wire;

import React, { useState } from 'react';
import { TrendingUp, FileText, Users, DollarSign, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const Flow = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    landSize: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Submission Received!",
      description: "Our team will review your land details and contact you shortly.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      landSize: '',
      message: ''
    });
  };

  const flowSteps = [
    {
      icon: <DollarSign className="h-12 w-12" />,
      letter: 'F',
      title: 'Fund',
      description: 'We fund the complete development of your land'
    },
    {
      icon: <FileText className="h-12 w-12" />,
      letter: 'L',
      title: 'Lease',
      description: 'The project is leased to generate steady monthly income'
    },
    {
      icon: <Users className="h-12 w-12" />,
      letter: 'O',
      title: 'Ownership',
      description: 'Clear ownership structure with flexible exit options'
    },
    {
      icon: <TrendingUp className="h-12 w-12" />,
      letter: 'W',
      title: 'Wealth',
      description: 'Continuous wealth creation for all stakeholders'
    }
  ];

  const benefits = [
    'No upfront investment required',
    'Monthly rental income',
    'Professional project management',
    'Transparent partnership terms',
    'Long-term wealth creation',
    'Tax-efficient structure',
    'Market-leading returns',
    'Full legal compliance'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">FLOW</h1>
          <p className="text-2xl md:text-3xl mb-4">
            Turn Land into Monthly Cashflow
          </p>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Not once. Every month. A revolutionary land partnership model.
          </p>
        </div>
      </section>

      {/* What is FLOW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What is FLOW?</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              FLOW is a unique land partnership model where landowners, developers, and investors come together to create sustainable value. Instead of selling your land once, transform it into a continuous source of income while retaining ownership benefits.
            </p>
          </div>

          {/* FLOW Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flowSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  {step.icon}
                </div>
                <div className="text-5xl font-bold text-primary mb-2">{step.letter}</div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Submit Your Land',
                description: 'Share details about your land location, size, and documents'
              },
              {
                step: '02',
                title: 'Feasibility Analysis',
                description: 'Our team conducts thorough market research and project feasibility'
              },
              {
                step: '03',
                title: 'Partnership Agreement',
                description: 'Sign transparent partnership terms with clear monthly income projections'
              },
              {
                step: '04',
                title: 'Development & Leasing',
                description: 'We develop the project and lease it to generate steady income'
              },
              {
                step: '05',
                title: 'Monthly Income',
                description: 'Receive consistent monthly rental income while maintaining ownership'
              }
            ].map((item, index) => (
              <div key={index} className="flex items-start bg-white p-6 rounded-lg shadow-md">
                <div className="flex-shrink-0 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mr-6">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Benefits for Landowners</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Land Form */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Submit Your Land</h2>
            <p className="text-xl text-gray-300">
              Start your journey to continuous income today
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <Label htmlFor="location" className="text-white">Location *</Label>
                  <Input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="City, Area"
                    className="bg-white"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="landSize" className="text-white">Land Size (in sq. ft or acres) *</Label>
                <Input
                  id="landSize"
                  name="landSize"
                  value={formData.landSize}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 5000 sq. ft or 2 acres"
                  className="bg-white"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-white">Additional Details</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share any additional information about your land..."
                  className="bg-white"
                />
              </div>

              <Button type="submit" size="lg" className="w-full" variant="secondary">
                Submit Land Details
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Flow;

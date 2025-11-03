import React, { useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { projects } from '../data/mockData';
import { MapPin, Home, CheckCircle2, ArrowLeft, Phone, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';

const ProjectDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const action = searchParams.get('action');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button asChild>
            <Link to="/projects">Back to Projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Newly Launched':
        return 'bg-green-500';
      case 'Under Construction':
        return 'bg-blue-500';
      case 'Ready to Move':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Inquiry Submitted!",
      description: "Our team will contact you shortly.",
    });
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button variant="ghost" asChild>
            <Link to="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </div>

      {/* Hero Image */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Badge className={`${getStatusColor(project.status)} text-white mb-4`}>
              {project.status}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{project.name}</h1>
            <div className="flex items-center text-white text-lg">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{project.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-3xl font-bold mb-4">About This Project</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-1">{project.category}</div>
                    <div className="text-sm text-gray-600">Category</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-1">{project.location}</div>
                    <div className="text-sm text-gray-600">Location</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-1">{project.status}</div>
                    <div className="text-sm text-gray-600">Status</div>
                  </div>
                </div>
              </div>

              {/* Property Types & Pricing */}
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-3xl font-bold mb-6">Available Units</h2>
                <div className="space-y-4">
                  {Object.entries(project.prices).map(([type, price]) => (
                    <div
                      key={type}
                      className="flex justify-between items-center p-4 border rounded-lg hover:border-primary transition-colors"
                    >
                      <div className="flex items-center">
                        <Home className="h-6 w-6 text-primary mr-3" />
                        <span className="font-semibold text-lg">{type}</span>
                      </div>
                      <span className="text-2xl font-bold text-primary">{price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              {project.amenities && project.amenities.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-8">
                  <h2 className="text-3xl font-bold mb-6">Amenities</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Inquiry Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-8 sticky top-24">
                <h3 className="text-2xl font-bold mb-6">
                  {action ? `${action.charAt(0).toUpperCase() + action.slice(1)} This Property` : 'Interested?'}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Submit Inquiry
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t space-y-4">
                  <h4 className="font-semibold text-lg">Need Help?</h4>
                  <div className="space-y-3">
                    <a href="tel:+919876543210" className="flex items-center text-gray-600 hover:text-primary transition-colors">
                      <Phone className="h-5 w-5 mr-2" />
                      +91 98765 43210
                    </a>
                    <a href="mailto:info@shivalikgroup.com" className="flex items-center text-gray-600 hover:text-primary transition-colors">
                      <Mail className="h-5 w-5 mr-2" />
                      info@shivalikgroup.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;

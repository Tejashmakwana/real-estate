import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, TrendingUp, Heart, Send } from 'lucide-react';
import { Button } from '../components/ui/button';

const Career = () => {
  const openPositions = [
    {
      id: 1,
      title: 'Senior Architect',
      department: 'Design',
      location: 'Ahmedabad',
      type: 'Full-time',
      description: 'Lead architectural design projects for premium developments'
    },
    {
      id: 2,
      title: 'Sales Manager',
      department: 'Sales',
      location: 'Ahmedabad',
      type: 'Full-time',
      description: 'Drive sales initiatives and manage channel partner relationships'
    },
    {
      id: 3,
      title: 'Project Manager',
      department: 'Operations',
      location: 'Ahmedabad',
      type: 'Full-time',
      description: 'Oversee project execution from planning to delivery'
    },
    {
      id: 4,
      title: 'Digital Marketing Specialist',
      department: 'Marketing',
      location: 'Ahmedabad',
      type: 'Full-time',
      description: 'Execute digital marketing campaigns and brand strategy'
    }
  ];

  const benefits = [
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Career Growth',
      description: 'Continuous learning and advancement opportunities'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Collaborative Culture',
      description: 'Work with talented professionals in a supportive environment'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Work-Life Balance',
      description: 'Flexible policies that prioritize your well-being'
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: 'Impactful Work',
      description: 'Shape Ahmedabad\'s skyline and communities'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Be part of a team that's building the future of Ahmedabad, one landmark at a time
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Shivalik?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join a workplace where innovation meets tradition, and your career can flourish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Open Positions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore current opportunities and find your perfect fit
            </p>
          </div>

          <div className="space-y-6">
            {openPositions.map((position) => (
              <div key={position.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{position.title}</h3>
                    <p className="text-gray-600 mb-4">{position.description}</p>
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary font-medium">
                        {position.department}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                        {position.location}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <Button asChild>
                      <Link to="/contact">
                        Apply Now
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Culture</h2>
              <p className="text-lg text-gray-700 mb-6">
                At Shivalik Group, we foster a culture of excellence, innovation, and sustainability. Our team is our greatest asset, and we believe in creating an environment where everyone can thrive.
              </p>
              <ul className="space-y-3">
                {[
                  'Inclusive and diverse workplace',
                  'Focus on sustainable practices',
                  'Professional development programs',
                  'Team building and social events',
                  'Recognition and rewards',
                  'Employee wellness initiatives'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400"
                alt="Team collaboration"
                className="rounded-lg shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400"
                alt="Office environment"
                className="rounded-lg shadow-md mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Don't See a Position for You?
          </h2>
          <p className="text-xl mb-8">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">
              <Send className="mr-2 h-5 w-5" />
              Send Your Resume
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Career;

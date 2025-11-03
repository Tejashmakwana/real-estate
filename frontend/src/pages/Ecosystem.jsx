import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, TrendingUp, Users, Leaf, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const Ecosystem = () => {
  const ecosystemPillars = [
    {
      icon: <Building2 className="h-12 w-12" />,
      title: 'Development',
      description: 'Creating sustainable spaces that blend modern design with environmental consciousness'
    },
    {
      icon: <TrendingUp className="h-12 w-12" />,
      title: 'Investment',
      description: 'Building wealth through strategic real estate opportunities'
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: 'Community',
      description: 'Connecting people, fostering relationships, and creating thriving neighborhoods'
    },
    {
      icon: <Leaf className="h-12 w-12" />,
      title: 'Sustainability',
      description: '100% green-certified projects with zero-water discharge and solar integration'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920)',
            opacity: 0.3
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            The Shivalik Ecosystem
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            More than real estate — a complete ecosystem connecting people, communities, and territories
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Building Integrated Communities</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              The Shivalik Ecosystem goes beyond traditional real estate development. We create integrated environments where residential, commercial, and community spaces come together to form vibrant, sustainable neighborhoods. Our ecosystem approach ensures that every project contributes to the larger vision of building better cities and better lives.
            </p>
          </div>
        </div>
      </section>

      {/* Ecosystem Pillars */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Ecosystem Pillars</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ecosystemPillars.map((pillar, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-gray-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fund Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Shivalik Fund</h2>
              <p className="text-lg text-gray-700 mb-6">
                The Shivalik Fund offers institutional and individual investors an opportunity to participate in carefully curated real estate projects. We focus on generating stable returns while contributing to sustainable urban development.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Diversified portfolio across asset classes',
                  'Professional fund management',
                  'Transparent reporting and governance',
                  'Focus on sustainable projects',
                  'Competitive returns with managed risk'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild>
                <Link to="/contact">
                  Learn More About Fund
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
                alt="Investment"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FLOW */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
                alt="FLOW"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">FLOW - Land Partnership</h2>
              <p className="text-lg text-white/90 mb-6">
                Turn your land into monthly cashflow with FLOW. A unique partnership model where landowners, developers, and investors come together to create value.
              </p>
              <div className="space-y-4 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-2">F - Fund</h3>
                  <p className="text-white/80">We fund the development</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">L - Lease</h3>
                  <p className="text-white/80">Projects are leased for steady income</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">O - Ownership</h3>
                  <p className="text-white/80">Clear ownership and exit options</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">W - Wealth</h3>
                  <p className="text-white/80">Continuous wealth creation for all stakeholders</p>
                </div>
              </div>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/flow">
                  Explore FLOW
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* WIRE */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">WIRE - Women in Real Estate</h2>
              <p className="text-lg text-gray-300 mb-6">
                Empowering women in the real estate industry through education, networking, and opportunity. WIRE is more than a platform — it's a movement.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Education and skill development',
                  'Networking and mentorship',
                  'Business opportunities',
                  'Industry recognition',
                  'Community building'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/wire">
                  Join WIRE
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800"
                alt="WIRE"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Be Part of the Ecosystem
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Whether you're an investor, landowner, or looking to join our community, there's a place for you in the Shivalik Ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/projects">Explore Projects</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ecosystem;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, MapPin, Building2, Users, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import ProjectCard from '../components/ProjectCard';
import { projects, locations, articles, stats } from '../data/mockData';

const Home = () => {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Modern Estately Style */}
      <section className="relative pt-8 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}\n            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Real Estate Ecosystem
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Connecting People,<br/>
                <span className="text-primary">Communities</span> &<br/>
                Territories
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Experience seamless real estate solutions that bring together modern living, sustainable development, and thriving communities across Ahmedabad.
              </p>
              
              {/* Search Bar */}
              <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-200/50 flex items-center gap-2">
                <div className="flex-1 flex items-center px-4 py-2 border-r border-gray-200">
                  <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                  <Input 
                    placeholder="Location" 
                    className="border-0 focus-visible:ring-0 text-gray-900"
                  />
                </div>
                <div className="flex-1 flex items-center px-4 py-2">
                  <Building2 className="h-5 w-5 text-gray-400 mr-2" />
                  <Input 
                    placeholder="Property type" 
                    className="border-0 focus-visible:ring-0 text-gray-900"
                  />
                </div>
                <Button size="lg" className="rounded-xl px-8">
                  <Search className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                {stats.slice(0, 3).map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Featured Property Card */}
            <div className="relative">
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200/50">
                <div className="relative h-80">
                  <img
                    src="https://shivalikgroup.com/banner/greenfield-banner.webp"
                    alt="Featured Property"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-1.5 bg-emerald-500/10 backdrop-blur-md text-emerald-700 rounded-full text-sm font-medium border border-emerald-200">
                      Newly Launched
                    </span>
                  </div>
                  <button className="absolute top-6 right-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-gray-600 text-sm mb-2">
                    <MapPin className="h-4 w-4 mr-1 text-primary" />
                    <span>Shantigram, Ahmedabad</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Shivalik Greenfield</h3>
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                    <div>
                      <div className="text-sm text-gray-600">Starting from</div>
                      <div className="text-2xl font-bold text-gray-900">₹1.77 Cr*</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">3 & 4 BHK</div>
                      <div className="text-sm font-medium text-gray-900">Premium Apartments</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button asChild className="flex-1 rounded-full">
                      <Link to="/projects/greenfield">View Details</Link>
                    </Button>
                    <Button variant="outline" asChild className="flex-1 rounded-full border-gray-200">
                      <Link to="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Developments</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our premium projects across Ahmedabad, designed for modern living and sustainable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild variant="outline">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Locations Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Presence</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Strategically located across Ahmedabad's most sought-after neighborhoods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {locations.slice(0, 8).map((location) => (
              <Link
                key={location.id}
                to={`/territory#${location.id}`}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-4 text-white">
                    <h3 className="text-xl font-bold">{location.name}</h3>
                    <p className="text-sm text-gray-200">{location.city}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild variant="outline">
              <Link to="/territory">View All Locations</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why Choose<br />Shivalik Group?
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                We don't just build for today — we build systems that serve people and cities for the future. Since 1998, we've been quietly shaping Ahmedabad's skyline.
              </p>
              <div className="space-y-4">
                {[
                  'Human-first approach to development',
                  'Architectural precision & innovation',
                  'Lifecycle-focused delivery',
                  'Built sustainably & digitally',
                  '100% green-certified projects',
                  'Zero-water discharge commitment'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" asChild className="mt-8">
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://shivalikgroup.com/gallery/Greenfield_Clubhouse.png"
                alt="Green Building"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Recent Articles</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest insights from the real estate world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{article.date}</div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild variant="outline">
              <Link to="/blog">
                View All Articles
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Discover how we're building what's next — consciously, systemically, and beautifully.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/projects">Explore Projects</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

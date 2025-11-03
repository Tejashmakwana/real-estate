import React from 'react';
import { locations } from '../data/mockData';
import { MapPin } from 'lucide-react';

const Territory = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Presence</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Strategically located across Ahmedabad's most sought-after neighborhoods, connecting communities and territories
          </p>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Interactive map will be displayed here</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {locations.map((location) => (
              <div
                key={location.id}
                id={location.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <MapPin className="h-5 w-5 text-primary mr-2" />
                    <h3 className="text-2xl font-bold">
                      {location.name} - {location.city}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{location.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Territory;

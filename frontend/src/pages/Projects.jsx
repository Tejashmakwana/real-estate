import React, { useState } from 'react';
import { projects as allProjects } from '../data/mockData';
import ProjectCard from '../components/ProjectCard';
import { Filter, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';

const Projects = () => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    categories: [],
    propertyTypes: [],
    locations: [],
    status: [],
    actions: []
  });

  const categories = ['Residential', 'Commercial', 'Land'];
  const propertyTypes = ['2BHK', '3BHK', '4BHK', 'Penthouse', 'Offices', 'Showroom', 'Land'];
  const locations = [...new Set(allProjects.map(p => p.location))];
  const statuses = ['Newly Launched', 'Under Construction', 'Ready to Move'];
  const actions = ['Buy', 'Invest', 'Lease'];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      const current = prev[filterType];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [filterType]: updated };
    });
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      propertyTypes: [],
      locations: [],
      status: [],
      actions: []
    });
  };

  const filteredProjects = allProjects.filter(project => {
    if (filters.categories.length && !filters.categories.includes(project.category)) return false;
    if (filters.locations.length && !filters.locations.includes(project.location)) return false;
    if (filters.status.length && !filters.status.includes(project.status)) return false;
    if (filters.propertyTypes.length && !project.propertyTypes.some(pt => filters.propertyTypes.includes(pt))) return false;
    if (filters.actions.length && !project.actions.some(a => filters.actions.includes(a))) return false;
    return true;
  });

  const activeFiltersCount = Object.values(filters).flat().length;

  const FilterSection = ({ title, options, filterKey }) => (
    <div className="mb-6">
      <h3 className="font-semibold text-sm mb-3 text-gray-900">{title}</h3>
      <div className="space-y-2">
        {options.map(option => (
          <div key={option} className="flex items-center">
            <Checkbox
              id={`${filterKey}-${option}`}
              checked={filters[filterKey].includes(option)}
              onCheckedChange={() => handleFilterChange(filterKey, option)}
            />
            <label
              htmlFor={`${filterKey}-${option}`}
              className="ml-2 text-sm text-gray-700 cursor-pointer"
            >
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our portfolio of thoughtfully designed residential and commercial developments across Ahmedabad
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold">Filters</h2>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                )}
              </div>

              <FilterSection title="Categories" options={categories} filterKey="categories" />
              <FilterSection title="Property Types" options={propertyTypes} filterKey="propertyTypes" />
              <FilterSection title="Locations" options={locations} filterKey="locations" />
              <FilterSection title="Status" options={statuses} filterKey="status" />
              <FilterSection title="Purpose" options={actions} filterKey="actions" />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-6 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge className="ml-2">{activeFiltersCount}</Badge>
                )}
              </Button>
              <p className="text-sm text-gray-600">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
              </p>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProjects.map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg mb-4">No projects found matching your criteria</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 lg:hidden">
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold">Filters</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <FilterSection title="Categories" options={categories} filterKey="categories" />
              <FilterSection title="Property Types" options={propertyTypes} filterKey="propertyTypes" />
              <FilterSection title="Locations" options={locations} filterKey="locations" />
              <FilterSection title="Status" options={statuses} filterKey="status" />
              <FilterSection title="Purpose" options={actions} filterKey="actions" />

              <div className="pt-6 border-t flex gap-3">
                <Button variant="outline" onClick={clearFilters} className="flex-1">
                  Clear All
                </Button>
                <Button onClick={() => setMobileFiltersOpen(false)} className="flex-1">
                  Show {filteredProjects.length} Results
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;

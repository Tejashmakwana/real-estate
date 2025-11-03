import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Home, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProjectCard = ({ project }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Newly Launched':
        return 'bg-emerald-500/10 text-emerald-700 border-emerald-200';
      case 'Under Construction':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'Ready to Move':
        return 'bg-orange-500/10 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-500/10 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <Link to={`/projects/${project.id}`} className="block relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        {/* Status Badge */}
        <Badge className={`absolute top-4 left-4 ${getStatusColor(project.status)} border backdrop-blur-sm`}>
          {project.status}
        </Badge>
        {/* Bookmark Icon */}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </Link>

      {/* Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center text-gray-600 text-sm mb-2">
          <MapPin className="h-4 w-4 mr-1.5 text-primary" />
          <span>{project.location}</span>
        </div>

        <Link to={`/projects/${project.id}`}>
          <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
            {project.name}
          </h3>
        </Link>

        {/* Property Types & Prices */}
        <div className="space-y-2 mb-4 pb-4 border-b border-gray-100">
          {Object.entries(project.prices).slice(0, 2).map(([type, price]) => (
            <div key={type} className="flex justify-between items-center">
              <div className="flex items-center text-gray-700 text-sm">
                <Home className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                <span>{type}</span>
              </div>
              <span className="font-semibold text-gray-900">{price}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {project.actions.slice(0, 2).map((action) => (
            <Button
              key={action}
              variant={action === 'Buy' ? 'default' : 'outline'}
              size="sm"
              asChild
              className={`flex-1 rounded-full text-xs ${
                action === 'Buy' ? '' : 'border-gray-200 hover:border-primary'
              }`}
            >
              <Link to={`/projects/${project.id}?action=${action.toLowerCase()}`}>
                {action}
              </Link>
            </Button>
          ))}
          {project.actions.length > 2 && (
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="w-10 h-10 p-0 rounded-full"
            >
              <Link to={`/projects/${project.id}`}>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

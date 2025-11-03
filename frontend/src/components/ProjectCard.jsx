import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProjectCard = ({ project }) => {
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

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <Link to={`/projects/${project.id}`} className="block relative overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        {/* Status Badge */}
        <Badge className={`absolute top-4 left-4 ${getStatusColor(project.status)} text-white`}>
          {project.status}
        </Badge>
      </Link>

      {/* Content */}
      <div className="p-6">
        <Link to={`/projects/${project.id}`}>
          <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
            {project.name}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{project.location}</span>
        </div>

        {/* Property Types & Prices */}
        <div className="space-y-2 mb-4">
          {Object.entries(project.prices).map(([type, price]) => (
            <div key={type} className="flex justify-between items-center text-sm">
              <div className="flex items-center text-gray-700">
                <Home className="h-4 w-4 mr-1" />
                <span>{type}</span>
              </div>
              <span className="font-semibold text-primary">{price}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-4 border-t">
          {project.actions.map((action) => (
            <Button
              key={action}
              variant={action === 'Buy' ? 'default' : 'outline'}
              size="sm"
              asChild
              className="flex-1"
            >
              <Link to={`/projects/${project.id}?action=${action.toLowerCase()}`}>
                {action}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

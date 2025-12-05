import React from 'react';
import { BarChart3 } from 'lucide-react';

const ProjectProgressChart: React.FC = () => {
  const projects = [
    { name: 'Marina Bay Tower', progress: 85, budget: '₹450K', status: 'on-track' },
    { name: 'Green Valley Resort', progress: 62, budget: '₹680K', status: 'at-risk' },
    { name: 'Tech Campus Phase 2', progress: 40, budget: '₹320K', status: 'on-track' },
    { name: 'Luxury Apartments', progress: 95, budget: '₹280K', status: 'completed' },
    { name: 'Shopping Complex', progress: 25, budget: '₹520K', status: 'on-track' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'on-track':
        return 'text-blue-600 bg-blue-50';
      case 'at-risk':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getProgressColor = (progress: number, status: string) => {
    if (status === 'completed') return 'bg-green-500';
    if (status === 'at-risk') return 'bg-red-500';
    return 'bg-blue-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Project Progress</h3>
        <BarChart3 className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{project.name}</h4>
                <p className="text-sm text-gray-600">Budget: {project.budget}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-900">{project.progress}%</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}
                >
                  {project.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(project.progress, project.status)}`}
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectProgressChart;
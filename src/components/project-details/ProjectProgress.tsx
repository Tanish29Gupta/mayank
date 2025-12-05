import React from 'react';
import { TrendingUp, CheckCircle, Clock, AlertTriangle, Calendar } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  progress: number;
  status: string;
  startDate: string;
  endDate: string;
}

interface ProjectProgressProps {
  project: Project;
}

const ProjectProgress: React.FC<ProjectProgressProps> = ({ project }) => {
  const milestones = [
    {
      id: 1,
      name: 'Site Preparation',
      progress: 100,
      status: 'completed',
      startDate: '2024-03-15',
      endDate: '2024-04-01',
      description: 'Site clearing, excavation, and foundation preparation'
    },
    {
      id: 2,
      name: 'Foundation Work',
      progress: 95,
      status: 'in-progress',
      startDate: '2024-04-01',
      endDate: '2024-05-15',
      description: 'Concrete foundation, basement construction, and waterproofing'
    },
    {
      id: 3,
      name: 'Structural Framework',
      progress: 75,
      status: 'in-progress',
      startDate: '2024-05-15',
      endDate: '2024-07-30',
      description: 'Steel frame construction, concrete slabs, and structural elements'
    },
    {
      id: 4,
      name: 'Roofing & Exterior',
      progress: 45,
      status: 'in-progress',
      startDate: '2024-07-30',
      endDate: '2024-09-15',
      description: 'Roof installation, exterior walls, and weatherproofing'
    },
    {
      id: 5,
      name: 'MEP Installation',
      progress: 20,
      status: 'scheduled',
      startDate: '2024-09-15',
      endDate: '2024-11-30',
      description: 'Mechanical, electrical, and plumbing systems installation'
    },
    {
      id: 6,
      name: 'Interior Finishing',
      progress: 0,
      status: 'scheduled',
      startDate: '2024-11-30',
      endDate: '2025-02-15',
      description: 'Interior walls, flooring, painting, and fixture installation'
    },
    {
      id: 7,
      name: 'Final Inspection',
      progress: 0,
      status: 'scheduled',
      startDate: '2025-02-15',
      endDate: '2025-03-01',
      description: 'Quality control, safety inspection, and project handover'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'delayed':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'in-progress':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'delayed':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'scheduled':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getProgressColor = (progress: number, status: string) => {
    if (status === 'completed') return 'bg-green-500';
    if (status === 'delayed') return 'bg-red-500';
    if (progress > 0) return 'bg-blue-500';
    return 'bg-gray-300';
  };

  const completedMilestones = milestones.filter(m => m.status === 'completed').length;
  const totalMilestones = milestones.length;
  const overallProgress = Math.round((milestones.reduce((sum, m) => sum + m.progress, 0) / milestones.length));

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-blue-500" />
            <span className="text-3xl font-bold text-blue-600">{overallProgress}%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Overall Progress</h3>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <span className="text-3xl font-bold text-green-600">{completedMilestones}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Completed Milestones</h3>
          <p className="text-sm text-gray-500 mt-1">of {totalMilestones} total milestones</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 text-orange-500" />
            <span className="text-3xl font-bold text-orange-600">
              {Math.ceil((new Date(project.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Days Remaining</h3>
          <p className="text-sm text-gray-500 mt-1">Until project completion</p>
        </div>
      </div>

      {/* Milestone Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Milestones</h3>
        
        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className="relative">
              {/* Timeline Line */}
              {index < milestones.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"></div>
              )}
              
              <div className="flex items-start space-x-4">
                {/* Status Icon */}
                <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                  milestone.status === 'completed' ? 'border-green-200 bg-green-50' :
                  milestone.status === 'in-progress' ? 'border-blue-200 bg-blue-50' :
                  milestone.status === 'delayed' ? 'border-red-200 bg-red-50' :
                  'border-gray-200 bg-gray-50'
                }`}>
                  {getStatusIcon(milestone.status)}
                </div>
                
                {/* Milestone Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{milestone.name}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(milestone.status)}`}>
                      {milestone.status.replace('-', ' ')}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      Start: {new Date(milestone.startDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      End: {new Date(milestone.endDate).toLocaleDateString()}
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">{milestone.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(milestone.progress, milestone.status)}`}
                        style={{ width: `${milestone.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Progress Timeline</h3>
        
        <div className="space-y-4">
          {milestones.map((milestone) => (
            <div key={milestone.id} className="flex items-center space-x-4">
              <div className="w-32 text-sm font-medium text-gray-900 truncate">
                {milestone.name}
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                <div
                  className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(milestone.progress, milestone.status)}`}
                  style={{ width: `${milestone.progress}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                  {milestone.progress}%
                </span>
              </div>
              <div className="w-20 text-sm text-gray-600 text-right">
                {milestone.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectProgress;
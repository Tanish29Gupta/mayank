import React, { useState } from 'react';
import { Plus, Search, Filter, MapPin, Calendar, IndianRupee, Users } from 'lucide-react';
import ProjectCard from './project/ProjectCard';
import ProjectModal from './project/ProjectModal';

interface ProjectsProps {
  onProjectSelect?: (projectId: number) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onProjectSelect }) => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const projects = [
    {
      id: 1,
      name: 'Gargash clinic',
      description: 'A state-of-the-art medical facility in Dubai offering comprehensive healthcare services with advanced technology and expert specialists.',
      status: 'in-progress',
      progress: 85,
      budget: 450000,
      location: 'Downtown Dubai, UAE',
      startDate: '2024-03-15',
      endDate: '2025-06-30',
      team: ['John Smith', 'Sarah Johnson', 'Mike Chen'],
      image: 'https://res.cloudinary.com/dvgoquoqv/image/upload/v1755834377/WhatsApp_Image_2025-08-18_at_22.51.43_aab75327_z7aiu2.jpg',
    },
    {
      id: 2,
      name: 'BOSS STUDIO',
      description: 'A premium creative studio specializing in modern design, branding, and innovative digital experiences.',
      status: 'in-progress',
      progress: 62,
      budget: 680000,
      location: 'Al Ain, UAE',
      startDate: '2024-01-10',
      endDate: '2025-08-15',
      team: ['Emma Wilson', 'David Lee', 'Anna Rodriguez'],
      image: 'https://res.cloudinary.com/dvgoquoqv/image/upload/v1755795701/booss-stdio_yiqgdt.jpg',
    },
    {
      id: 3,
      name: 'Tech Campus Phase 2',
      description: 'Modern office complex for tech companies',
      status: 'in-progress',
      progress: 40,
      budget: 320000,
      location: 'Abu Dhabi, UAE',
      startDate: '2024-05-01',
      endDate: '2025-12-20',
      team: ['Robert Taylor', 'Lisa Park'],
      image: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      name: 'Luxury Apartments',
      description: 'High-end residential complex with amenities',
      status: 'completed',
      progress: 100,
      budget: 280000,
      location: 'Sharjah, UAE',
      startDate: '2023-08-15',
      endDate: '2024-11-30',
      team: ['Jennifer Adams', 'Mark Thompson'],
      image: 'https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Projects</h2>
          <p className="text-gray-600 mt-1">Manage all your construction projects</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>

      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="all">All Status</option>
            <option value="in-progress">In Progress</option>
            <option value="at-risk">At Risk</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} onSelect={onProjectSelect} />
        ))}
      </div>

      {showModal && (
        <ProjectModal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default Projects;
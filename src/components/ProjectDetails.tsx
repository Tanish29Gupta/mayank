import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, IndianRupee, Users, Camera, Download, Share2, Edit, Plus, X } from 'lucide-react';
import ProjectGallery from './project-details/ProjectGallery';
import ProjectInfo from './project-details/ProjectInfo';
import ProjectProgress from './project-details/ProjectProgress';
import ProjectTeam from './project-details/ProjectTeam';
import ProjectDocuments from './project-details/ProjectDocuments';
import ProjectTimeline from './project-details/ProjectTimeline';

interface ProjectDetailsProps {
  projectId: number;
  onBack: () => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ projectId, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock project data - in real app, this would come from API
  const project = {
    id: projectId,
    name: projectId === 1 ? 'Gargash Clinic' : projectId === 2 ? 'BOSS STUDIO' : 'Tech Campus Phase 2',
    description: projectId === 1
      ? 'A state-of-the-art medical facility in Dubai offering comprehensive healthcare services with advanced technology and expert specialists.'
      : projectId === 2
        ? 'A premium creative studio specializing in modern design, branding, and innovative digital experiences.'
        : 'Modern office complex for tech companies with sustainable design and smart building features.',
    status: 'in-progress',
    progress: projectId === 1 ? 85 : projectId === 2 ? 62 : 40,
    budget: projectId === 1 ? 450000 : projectId === 2 ? 680000 : 320000,
    spent: projectId === 1 ? 382500 : projectId === 2 ? 421600 : 128000,
    location: projectId === 1 ? 'Downtown Dubai, UAE' : projectId === 2 ? 'Al Ain, UAE' : 'Abu Dhabi, UAE',
    startDate: projectId === 1 ? '2024-03-15' : projectId === 2 ? '2024-01-10' : '2024-05-01',
    endDate: projectId === 1 ? '2025-06-30' : projectId === 2 ? '2025-08-15' : '2025-12-20',
    client: projectId === 1 ? 'Gargash Healthcare Group' : projectId === 2 ? 'Boss Creative Agency' : 'Tech Innovations LLC',
    architect: 'John Smith',
    contractor: projectId === 1 ? 'Emirates Construction' : projectId === 2 ? 'Modern Builders' : 'Future Build Co.',
    area: projectId === 1 ? '2,450 m²' : projectId === 2 ? '1,800 m²' : '3,200 m²',
    floors: projectId === 1 ? 3 : projectId === 2 ? 2 : 8,
    team: [
      { name: 'John Smith', role: 'Lead Architect', avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100' },
      { name: 'Sarah Johnson', role: 'Project Manager', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100' },
      { name: 'Mike Chen', role: 'Structural Engineer', avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100' },
      { name: 'Emma Wilson', role: 'Interior Designer', avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100' },
    ],
    images: projectId === 1 ? [
      {
        id: 1,
        url: 'https://res.cloudinary.com/dvgoquoqv/image/upload/v1755834377/WhatsApp_Image_2025-08-18_at_22.51.43_aab75327_z7aiu2.jpg',
        title: 'Main Entrance',
        category: 'exterior',
        date: '2025-01-15',
        description: 'Modern glass facade with LED lighting'
      },
      {
        id: 2,
        url: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Reception Area',
        category: 'interior',
        date: '2025-01-12',
        description: 'Spacious reception with modern furniture'
      },
      {
        id: 3,
        url: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Medical Equipment Room',
        category: 'interior',
        date: '2025-01-10',
        description: 'State-of-the-art medical equipment installation'
      },
      {
        id: 4,
        url: 'https://images.pexels.com/photos/3825581/pexels-photo-3825581.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Construction Progress',
        category: 'progress',
        date: '2025-01-08',
        description: 'Foundation and structural work completion'
      },
      {
        id: 5,
        url: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Consultation Rooms',
        category: 'interior',
        date: '2025-01-05',
        description: 'Private consultation rooms with natural lighting'
      },
      {
        id: 6,
        url: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Parking Area',
        category: 'exterior',
        date: '2025-01-03',
        description: 'Multi-level parking facility'
      }
    ] : projectId === 2 ? [
      {
        id: 1,
        url: 'https://res.cloudinary.com/dvgoquoqv/image/upload/v1755795701/booss-stdio_yiqgdt.jpg',
        title: 'Studio Main Space',
        category: 'interior',
        date: '2025-01-14',
        description: 'Open creative workspace with modern design'
      },
      {
        id: 2,
        url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Meeting Room',
        category: 'interior',
        date: '2025-01-11',
        description: 'Glass-walled conference room'
      },
      {
        id: 3,
        url: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Creative Lounge',
        category: 'interior',
        date: '2025-01-09',
        description: 'Relaxation area for creative team'
      },
      {
        id: 4,
        url: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Building Progress',
        category: 'progress',
        date: '2025-01-07',
        description: 'Exterior construction progress'
      }
    ] : [
      {
        id: 1,
        url: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Campus Overview',
        category: 'exterior',
        date: '2025-01-13',
        description: 'Modern tech campus with glass facades'
      },
      {
        id: 2,
        url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Office Spaces',
        category: 'interior',
        date: '2025-01-10',
        description: 'Open plan office areas'
      },
      {
        id: 3,
        url: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800',
        title: 'Construction Site',
        category: 'progress',
        date: '2025-01-08',
        description: 'Foundation work in progress'
      }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'progress', label: 'Progress' },
    { id: 'team', label: 'Team' },
    { id: 'documents', label: 'Documents' },
    { id: 'timeline', label: 'Timeline' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'in-progress':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'at-risk':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-gray-600">{project.client}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(project.status)}`}>
                {project.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Download className="w-5 h-5" />
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Project</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6">
          <div className="flex space-x-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'overview' && <ProjectInfo project={project} />}
        {activeTab === 'gallery' && <ProjectGallery images={project.images} projectName={project.name} />}
        {activeTab === 'progress' && <ProjectProgress project={project} />}
        {activeTab === 'team' && <ProjectTeam team={project.team} />}
        {activeTab === 'documents' && <ProjectDocuments projectId={project.id} />}
        {activeTab === 'timeline' && <ProjectTimeline project={project} />}
      </div>
    </div>
  );
};

export default ProjectDetails;
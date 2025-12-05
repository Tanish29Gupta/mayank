import React from 'react';
import { Mail, Phone, MessageCircle, Star, Award, Calendar } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  avatar: string;
}

interface ProjectTeamProps {
  team: TeamMember[];
}

const ProjectTeam: React.FC<ProjectTeamProps> = ({ team }) => {
  // Extended team data with additional information
  const extendedTeam = [
    {
      ...team[0],
      email: 'john.smith@roundtriangle.ae',
      phone: '+971-4-XXX-XXXX',
      experience: '12 years',
      rating: 4.9,
      projects: 45,
      specialties: ['Sustainable Design', 'Commercial Architecture', 'Project Management'],
      joinDate: '2024-03-15',
      status: 'active'
    },
    {
      ...team[1],
      email: 'sarah.johnson@roundtriangle.ae',
      phone: '+971-4-XXX-XXXY',
      experience: '8 years',
      rating: 4.8,
      projects: 32,
      specialties: ['Construction Management', 'Budget Planning', 'Quality Control'],
      joinDate: '2024-03-15',
      status: 'active'
    },
    {
      ...team[2],
      email: 'mike.chen@roundtriangle.ae',
      phone: '+971-4-XXX-XXXZ',
      experience: '10 years',
      rating: 4.7,
      projects: 38,
      specialties: ['Structural Analysis', 'Seismic Design', 'Building Codes'],
      joinDate: '2024-03-20',
      status: 'active'
    },
    {
      ...team[3],
      email: 'emma.wilson@roundtriangle.ae',
      phone: '+971-4-XXX-XXXA',
      experience: '6 years',
      rating: 4.9,
      projects: 28,
      specialties: ['Space Planning', 'Material Selection', 'Color Theory'],
      joinDate: '2024-04-01',
      status: 'active'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'away':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'offline':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Team Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{extendedTeam.length}</p>
          <p className="text-sm text-gray-600">Team Members</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {(extendedTeam.reduce((sum, member) => sum + member.rating, 0) / extendedTeam.length).toFixed(1)}
          </p>
          <p className="text-sm text-gray-600">Avg Rating</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {Math.round(extendedTeam.reduce((sum, member) => sum + parseInt(member.experience), 0) / extendedTeam.length)}
          </p>
          <p className="text-sm text-gray-600">Avg Experience</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {extendedTeam.reduce((sum, member) => sum + member.projects, 0)}
          </p>
          <p className="text-sm text-gray-600">Total Projects</p>
        </div>
      </div>

      {/* Team Members */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {extendedTeam.map((member, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start space-x-4">
              <div className="relative">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(member.status)}`}>
                    {member.status}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{member.role}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-500">Experience</p>
                    <p className="font-medium text-gray-900">{member.experience}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Projects</p>
                    <p className="font-medium text-gray-900">{member.projects}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {renderStars(member.rating)}
                  </div>
                  <span className="text-sm font-medium text-gray-900">{member.rating}</span>
                </div>
                
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">Specialties</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">Email</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">Call</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">Chat</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Team Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Team Performance</h3>
        
        <div className="space-y-4">
          {extendedTeam.map((member, index) => (
            <div key={index} className="flex items-center space-x-4">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900">{member.name}</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {renderStars(member.rating)}
                    </div>
                    <span className="text-sm text-gray-600">{member.rating}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${(member.rating / 5) * 100}%` }}
                  />
                </div>
              </div>
              <div className="text-sm text-gray-600">
                {member.projects} projects
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Contact Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {extendedTeam.map((member, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">{member.name}</p>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{member.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{member.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Joined {new Date(member.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectTeam;
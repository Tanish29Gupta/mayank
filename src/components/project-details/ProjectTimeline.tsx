import React from 'react';
import { Calendar, Clock, CheckCircle, AlertTriangle, User, MapPin } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
}

interface ProjectTimelineProps {
  project: Project;
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ project }) => {
  const timelineEvents = [
    {
      id: 1,
      title: 'Project Kickoff Meeting',
      description: 'Initial project meeting with all stakeholders',
      date: '2024-03-15',
      time: '09:00 AM',
      type: 'meeting',
      status: 'completed',
      attendees: ['John Smith', 'Sarah Johnson', 'Client Team'],
      location: 'Round Triangle Office'
    },
    {
      id: 2,
      title: 'Site Survey Completed',
      description: 'Comprehensive site analysis and measurements',
      date: '2024-03-18',
      time: '10:30 AM',
      type: 'milestone',
      status: 'completed',
      attendees: ['Mike Chen', 'Survey Team'],
      location: 'Project Site'
    },
    {
      id: 3,
      title: 'Design Phase Started',
      description: 'Initial architectural designs and concepts',
      date: '2024-03-20',
      time: '02:00 PM',
      type: 'phase',
      status: 'completed',
      attendees: ['John Smith', 'Emma Wilson'],
      location: 'Design Studio'
    },
    {
      id: 4,
      title: 'Client Design Review',
      description: 'Presentation of initial design concepts to client',
      date: '2024-04-02',
      time: '11:00 AM',
      type: 'meeting',
      status: 'completed',
      attendees: ['John Smith', 'Emma Wilson', 'Client Team'],
      location: 'Client Office'
    },
    {
      id: 5,
      title: 'Permit Application Submitted',
      description: 'Building permits submitted to local authorities',
      date: '2024-04-10',
      time: '03:30 PM',
      type: 'milestone',
      status: 'completed',
      attendees: ['Sarah Johnson'],
      location: 'Municipality Office'
    },
    {
      id: 6,
      title: 'Construction Phase Begins',
      description: 'Ground breaking and foundation work starts',
      date: '2024-05-01',
      time: '08:00 AM',
      type: 'phase',
      status: 'in-progress',
      attendees: ['Construction Team', 'Mike Chen'],
      location: 'Project Site'
    },
    {
      id: 7,
      title: 'Foundation Inspection',
      description: 'Quality control inspection of foundation work',
      date: '2024-06-15',
      time: '10:00 AM',
      type: 'inspection',
      status: 'scheduled',
      attendees: ['Mike Chen', 'Quality Inspector'],
      location: 'Project Site'
    },
    {
      id: 8,
      title: 'Structural Framework Review',
      description: 'Mid-project review of structural progress',
      date: '2024-08-20',
      time: '02:00 PM',
      type: 'meeting',
      status: 'scheduled',
      attendees: ['All Team Members', 'Client Team'],
      location: 'Project Site'
    },
    {
      id: 9,
      title: 'Interior Design Phase',
      description: 'Interior finishing and design implementation',
      date: '2024-11-01',
      time: '09:00 AM',
      type: 'phase',
      status: 'scheduled',
      attendees: ['Emma Wilson', 'Interior Team'],
      location: 'Project Site'
    },
    {
      id: 10,
      title: 'Final Inspection & Handover',
      description: 'Project completion and client handover',
      date: '2025-02-28',
      time: '11:00 AM',
      type: 'milestone',
      status: 'scheduled',
      attendees: ['All Team Members', 'Client Team'],
      location: 'Project Site'
    }
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'meeting':
        return <User className="w-5 h-5" />;
      case 'milestone':
        return <CheckCircle className="w-5 h-5" />;
      case 'phase':
        return <Calendar className="w-5 h-5" />;
      case 'inspection':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getEventColor = (status: string, type: string) => {
    if (status === 'completed') {
      return 'text-green-600 bg-green-50 border-green-200';
    }
    if (status === 'in-progress') {
      return 'text-blue-600 bg-blue-50 border-blue-200';
    }
    
    switch (type) {
      case 'meeting':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'milestone':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'phase':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'inspection':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'in-progress':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'scheduled':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const isUpcoming = (date: string) => {
    return new Date(date) > new Date();
  };

  const isPast = (date: string) => {
    return new Date(date) < new Date();
  };

  const isToday = (date: string) => {
    const today = new Date();
    const eventDate = new Date(date);
    return eventDate.toDateString() === today.toDateString();
  };

  return (
    <div className="space-y-6">
      {/* Timeline Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {timelineEvents.filter(event => event.status === 'completed').length}
          </p>
          <p className="text-sm text-gray-600">Completed</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {timelineEvents.filter(event => event.status === 'in-progress').length}
          </p>
          <p className="text-sm text-gray-600">In Progress</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {timelineEvents.filter(event => event.status === 'scheduled').length}
          </p>
          <p className="text-sm text-gray-600">Scheduled</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <User className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {timelineEvents.filter(event => event.type === 'meeting').length}
          </p>
          <p className="text-sm text-gray-600">Meetings</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Timeline</h3>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          
          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <div key={event.id} className="relative flex items-start space-x-6">
                {/* Timeline Dot */}
                <div className={`relative z-10 w-16 h-16 rounded-full border-4 flex items-center justify-center ${getEventColor(event.status, event.type)}`}>
                  {getEventIcon(event.type)}
                </div>
                
                {/* Event Content */}
                <div className="flex-1 min-w-0">
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">{event.title}</h4>
                        <p className="text-gray-600 mt-1">{event.description}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(event.status)}`}>
                        {event.status.replace('-', ' ')}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className={`${isToday(event.date) ? 'font-bold text-blue-600' : 'text-gray-600'}`}>
                          {new Date(event.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{event.location}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <p className="text-sm text-gray-500 mb-2">Attendees:</p>
                      <div className="flex flex-wrap gap-2">
                        {event.attendees.map((attendee, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                          >
                            {attendee}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {isUpcoming(event.date) && event.status === 'scheduled' && (
                      <div className="mt-4 flex items-center space-x-2 text-sm text-orange-600">
                        <AlertTriangle className="w-4 h-4" />
                        <span>
                          Upcoming in {Math.ceil((new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Upcoming Events</h3>
        
        <div className="space-y-4">
          {timelineEvents
            .filter(event => isUpcoming(event.date) && event.status === 'scheduled')
            .slice(0, 3)
            .map(event => (
              <div key={event.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${getEventColor(event.status, event.type)}`}>
                    {getEventIcon(event.type)}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{event.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                      <span>{event.time}</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-orange-600 font-medium">
                  {Math.ceil((new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectTimeline;
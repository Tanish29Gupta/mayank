import React from 'react';
import { TrendingUp, Building, IndianRupee, AlertTriangle, Calendar, MapPin } from 'lucide-react';
import StatCard from './shared/StatCard';
import ProjectProgressChart from './charts/ProjectProgressChart';
import RecentActivity from './shared/RecentActivity';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const stats = [
    {
      title: 'Active Projects',
      value: '12',
      change: '+2 this month',
      changeType: 'positive' as const,
      icon: Building,
      color: 'blue',
    },
    {
      title: 'Total Budget',
      value: '₹2.4M',
      change: '+15% from last month',
      changeType: 'positive' as const,
      icon: IndianRupee,
      color: 'green',
    },
    {
      title: 'Completion Rate',
      value: '78%',
      change: '+5% from last week',
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'orange',
    },
    {
      title: 'Pending Issues',
      value: '8',
      change: '3 critical',
      changeType: 'negative' as const,
      icon: AlertTriangle,
      color: 'red',
    },
  ];

  const upcomingMilestones = [
    { project: 'Marina Bay Tower', milestone: 'Foundation Complete', date: '2025-01-15', status: 'on-track' },
    { project: 'Green Valley Resort', milestone: 'Design Approval', date: '2025-01-18', status: 'at-risk' },
    { project: 'Tech Campus Phase 2', milestone: 'Material Delivery', date: '2025-01-22', status: 'on-track' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back, John</h2>
          <p className="text-gray-600 mt-1">Here's what's happening with your projects today</p>
        </div>
        <button
          onClick={() => onNavigate('ai-analysis')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <span>Upload AutoCAD File</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProjectProgressChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Milestones</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingMilestones.map((milestone, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{milestone.project}</h4>
                  <p className="text-sm text-gray-600">{milestone.milestone}</p>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {milestone.date}
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${milestone.status === 'on-track'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                    }`}
                >
                  {milestone.status === 'on-track' ? 'On Track' : 'At Risk'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Site Locations</h3>
            <MapPin className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
              <div>
                <h4 className="font-medium text-gray-900">Marina Bay Tower</h4>
                <p className="text-sm text-gray-600">Downtown Dubai, UAE</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
              <div>
                <h4 className="font-medium text-gray-900">Green Valley Resort</h4>
                <p className="text-sm text-gray-600">Al Ain, UAE</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="w-3 h-3 bg-orange-500 rounded-full mr-4"></div>
              <div>
                <h4 className="font-medium text-gray-900">Tech Campus Phase 2</h4>
                <p className="text-sm text-gray-600">Abu Dhabi, UAE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
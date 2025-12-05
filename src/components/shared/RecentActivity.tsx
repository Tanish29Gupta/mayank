import React from 'react';
import { Clock, FileText, AlertCircle, CheckCircle } from 'lucide-react';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'document',
      title: 'AutoCAD file uploaded',
      project: 'Marina Bay Tower',
      time: '2 hours ago',
      icon: FileText,
      color: 'blue',
    },
    {
      id: 2,
      type: 'alert',
      title: 'Material shortage detected',
      project: 'Green Valley Resort',
      time: '4 hours ago',
      icon: AlertCircle,
      color: 'orange',
    },
    {
      id: 3,
      type: 'completed',
      title: 'Foundation inspection completed',
      project: 'Tech Campus Phase 2',
      time: '6 hours ago',
      icon: CheckCircle,
      color: 'green',
    },
    {
      id: 4,
      type: 'document',
      title: 'Budget revision submitted',
      project: 'Marina Bay Tower',
      time: '1 day ago',
      icon: FileText,
      color: 'blue',
    },
  ];

  const getIconColor = (color: string) => {
    switch (color) {
      case 'blue':
        return 'text-blue-500 bg-blue-50';
      case 'orange':
        return 'text-orange-500 bg-orange-50';
      case 'green':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <Clock className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getIconColor(activity.color)}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600">{activity.project}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium py-2 text-center transition-colors">
        View All Activities
      </button>
    </div>
  );
};

export default RecentActivity;
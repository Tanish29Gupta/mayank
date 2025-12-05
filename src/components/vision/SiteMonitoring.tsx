import React from 'react';
import { Eye, Shield, Users, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface SiteMonitoringProps {
  isActive: boolean;
}

const SiteMonitoring: React.FC<SiteMonitoringProps> = ({ isActive }) => {
  const monitoringStats = [
    {
      label: 'Active Workers',
      value: '12',
      icon: Users,
      color: 'blue',
      status: 'normal'
    },
    {
      label: 'Safety Score',
      value: '94%',
      icon: Shield,
      color: 'green',
      status: 'good'
    },
    {
      label: 'Uptime Today',
      value: '7.5h',
      icon: Clock,
      color: 'orange',
      status: 'normal'
    }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'safety',
      message: 'Worker without helmet detected',
      time: '2 min ago',
      severity: 'high',
      resolved: false
    },
    {
      id: 2,
      type: 'progress',
      message: 'Foundation work ahead of schedule',
      time: '15 min ago',
      severity: 'low',
      resolved: true
    },
    {
      id: 3,
      type: 'equipment',
      message: 'Crane operational status verified',
      time: '1h ago',
      severity: 'medium',
      resolved: true
    }
  ];

  const getIconColor = (color: string) => {
    switch (color) {
      case 'blue': return 'text-blue-500 bg-blue-50';
      case 'green': return 'text-green-500 bg-green-50';
      case 'orange': return 'text-orange-500 bg-orange-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-orange-200 bg-orange-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Eye className="w-6 h-6 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-900">Site Monitoring</h3>
        </div>
        
        <div className="space-y-4">
          {monitoringStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getIconColor(stat.color)}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-gray-700">{stat.label}</span>
                </div>
                <span className="font-semibold text-gray-900">{stat.value}</span>
              </div>
            );
          })}
        </div>

        <div className={`mt-4 p-3 rounded-lg border ${isActive ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            <span className={`text-sm font-medium ${isActive ? 'text-green-700' : 'text-gray-600'}`}>
              {isActive ? 'Real-time monitoring active' : 'Monitoring offline'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
          <span className="text-sm text-gray-500">{recentAlerts.filter(alert => !alert.resolved).length} unresolved</span>
        </div>
        
        <div className="space-y-3">
          {recentAlerts.map(alert => (
            <div key={alert.id} className={`p-3 border rounded-lg ${getSeverityColor(alert.severity)}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    {alert.resolved ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                    )}
                    <span className="text-sm font-medium text-gray-900">
                      {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)} Alert
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{alert.message}</p>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
                {!alert.resolved && (
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-center space-x-3 mb-3">
          <Shield className="w-6 h-6 text-blue-600" />
          <h3 className="font-semibold text-blue-900">AI Safety Monitoring</h3>
        </div>
        <p className="text-sm text-blue-800 mb-3">
          Advanced computer vision detects safety violations and compliance issues in real-time.
        </p>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-blue-700">Hard hat detection</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-blue-700">Safety vest monitoring</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-blue-700">Restricted area alerts</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-blue-700">Equipment status tracking</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteMonitoring;
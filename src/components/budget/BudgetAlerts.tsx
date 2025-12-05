import React from 'react';
import { AlertTriangle, TrendingUp, IndianRupee } from 'lucide-react';

const BudgetAlerts: React.FC = () => {
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Material Cost Overrun',
      message: 'Steel costs exceeded budget by ₹25K',
      project: 'Marina Bay Tower',
      severity: 'high',
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: 'info',
      title: 'Labor Budget Update',
      message: 'Overtime costs increasing due to weather delays',
      project: 'Green Valley Resort',
      severity: 'medium',
      icon: TrendingUp,
    },
    {
      id: 3,
      type: 'success',
      title: 'Equipment Savings',
      message: 'Saved ₹15K on equipment rental',
      project: 'Tech Campus Phase 2',
      severity: 'low',
      icon: IndianRupee,
    },
  ];

  const getSeverityColor = (severity: string, type: string) => {
    if (type === 'success') return 'text-green-600 bg-green-50 border-green-200';
    if (type === 'info') return 'text-blue-600 bg-blue-50 border-blue-200';

    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'text-red-500 bg-red-50';
      case 'info':
        return 'text-blue-500 bg-blue-50';
      case 'success':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Budget Alerts</h3>
        <span className="text-sm text-gray-500">{alerts.length} active</span>
      </div>

      <div className="space-y-4">
        {alerts.map(alert => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getSeverityColor(alert.severity, alert.type)}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getIconColor(alert.type)}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900">{alert.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{alert.project}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-6 text-sm text-blue-600 hover:text-blue-700 font-medium py-2 text-center transition-colors border-t border-gray-100 pt-4">
        View All Alerts
      </button>
    </div>
  );
};

export default BudgetAlerts;
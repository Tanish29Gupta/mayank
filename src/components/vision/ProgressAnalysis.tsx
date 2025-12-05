import React from 'react';
import { TrendingUp, Target, Calendar, BarChart3 } from 'lucide-react';

interface ProgressAnalysisProps {
  isActive: boolean;
}

const ProgressAnalysis: React.FC<ProgressAnalysisProps> = ({ isActive }) => {
  const progressData = [
    {
      phase: 'Foundation',
      planned: 100,
      actual: 87,
      status: 'on-track',
      dueDate: '2025-01-20'
    },
    {
      phase: 'Structural Framework',
      planned: 45,
      actual: 34,
      status: 'delayed',
      dueDate: '2025-02-15'
    },
    {
      phase: 'Roofing',
      planned: 0,
      actual: 0,
      status: 'scheduled',
      dueDate: '2025-03-10'
    },
    {
      phase: 'Interior Finishing',
      planned: 0,
      actual: 0,
      status: 'scheduled',
      dueDate: '2025-04-20'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track': return 'text-green-600 bg-green-50 border-green-200';
      case 'delayed': return 'text-red-600 bg-red-50 border-red-200';
      case 'ahead': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'scheduled': return 'text-gray-600 bg-gray-50 border-gray-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getProgressColor = (actual: number, planned: number) => {
    if (actual > planned) return 'bg-blue-500';
    if (actual >= planned * 0.9) return 'bg-green-500';
    if (actual >= planned * 0.7) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <TrendingUp className="w-6 h-6 text-green-500" />
          <h3 className="text-lg font-semibold text-gray-900">Progress Analysis</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-700">68%</p>
            <p className="text-sm text-gray-600">Overall Progress</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <p className="text-2xl font-bold text-orange-700">-3 days</p>
            <p className="text-sm text-gray-600">Schedule Variance</p>
          </div>
        </div>

        <div className={`p-3 rounded-lg border ${isActive ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
          <div className="flex items-center space-x-2">
            <BarChart3 className={`w-4 h-4 ${isActive ? 'text-green-600' : 'text-gray-500'}`} />
            <span className={`text-sm font-medium ${isActive ? 'text-green-700' : 'text-gray-600'}`}>
              {isActive ? 'Real-time progress tracking active' : 'Progress analysis paused'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Phase Progress</h3>
        
        <div className="space-y-4">
          {progressData.map((phase, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Target className="w-4 h-4 text-gray-400" />
                  <span className="font-medium text-gray-900">{phase.phase}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">
                    {phase.actual}% / {phase.planned}%
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(phase.status)}`}>
                    {phase.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
              
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-300 ${getProgressColor(phase.actual, phase.planned)}`}
                    style={{ width: `${Math.min(phase.actual, 100)}%` }}
                  />
                  {phase.planned > 0 && (
                    <div 
                      className="absolute top-0 w-0.5 h-3 bg-gray-400"
                      style={{ left: `${Math.min(phase.planned, 100)}%` }}
                    />
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Due: {phase.dueDate}</span>
                <span>
                  {phase.actual > phase.planned ? 'Ahead by ' : phase.actual < phase.planned ? 'Behind by ' : 'On target: '}
                  {Math.abs(phase.actual - phase.planned)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <div className="flex items-center space-x-3 mb-3">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h3 className="font-semibold text-green-900">AI Progress Insights</h3>
        </div>
        <p className="text-sm text-green-800 mb-4">
          Computer vision analyzes construction progress by comparing current state with planned milestones.
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Foundation completion: 87% detected vs 85% planned</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Material placement accuracy: 94% compliance</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Quality benchmarks: All parameters within tolerance</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressAnalysis;
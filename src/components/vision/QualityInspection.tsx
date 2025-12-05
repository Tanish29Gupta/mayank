import React from 'react';
import { Award, CheckCircle, AlertTriangle, XCircle, Zap } from 'lucide-react';

interface QualityInspectionProps {
  isActive: boolean;
}

const QualityInspection: React.FC<QualityInspectionProps> = ({ isActive }) => {
  const inspectionResults = [
    {
      id: 1,
      category: 'Structural Integrity',
      items: [
        { name: 'Concrete Strength', status: 'passed', score: 95, details: 'PSI: 4200 (Target: 4000)' },
        { name: 'Steel Reinforcement', status: 'passed', score: 88, details: 'Spacing within tolerance' },
        { name: 'Joint Quality', status: 'warning', score: 76, details: 'Minor gaps detected' }
      ]
    },
    {
      id: 2,
      category: 'Safety Compliance',
      items: [
        { name: 'Railing Height', status: 'passed', score: 100, details: '42" - Code compliant' },
        { name: 'Fire Safety', status: 'passed', score: 92, details: 'All exits clear' },
        { name: 'Electrical Safety', status: 'failed', score: 45, details: 'Exposed wiring detected' }
      ]
    },
    {
      id: 3,
      category: 'Material Quality',
      items: [
        { name: 'Surface Finish', status: 'passed', score: 89, details: 'Smooth, no defects' },
        { name: 'Waterproofing', status: 'warning', score: 78, details: 'Seal gaps at corners' },
        { name: 'Insulation', status: 'passed', score: 94, details: 'R-value meets specs' }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'warning':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const overallScore = Math.round(
    inspectionResults.reduce((total, category) => 
      total + category.items.reduce((sum, item) => sum + item.score, 0), 0
    ) / inspectionResults.reduce((total, category) => total + category.items.length, 0)
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Award className="w-6 h-6 text-purple-500" />
          <h3 className="text-lg font-semibold text-gray-900">Quality Inspection</h3>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200 mb-6">
          <div className={`text-4xl font-bold mb-2 ${getScoreColor(overallScore)}`}>
            {overallScore}%
          </div>
          <p className="text-sm text-gray-600">Overall Quality Score</p>
          <div className="mt-3 flex justify-center space-x-4 text-xs">
            <span className="flex items-center text-green-600">
              <CheckCircle className="w-3 h-3 mr-1" />
              {inspectionResults.reduce((count, cat) => 
                count + cat.items.filter(item => item.status === 'passed').length, 0
              )} Passed
            </span>
            <span className="flex items-center text-orange-600">
              <AlertTriangle className="w-3 h-3 mr-1" />
              {inspectionResults.reduce((count, cat) => 
                count + cat.items.filter(item => item.status === 'warning').length, 0
              )} Warnings
            </span>
            <span className="flex items-center text-red-600">
              <XCircle className="w-3 h-3 mr-1" />
              {inspectionResults.reduce((count, cat) => 
                count + cat.items.filter(item => item.status === 'failed').length, 0
              )} Failed
            </span>
          </div>
        </div>

        <div className={`p-3 rounded-lg border ${isActive ? 'border-purple-200 bg-purple-50' : 'border-gray-200 bg-gray-50'}`}>
          <div className="flex items-center space-x-2">
            <Zap className={`w-4 h-4 ${isActive ? 'text-purple-600' : 'text-gray-500'}`} />
            <span className={`text-sm font-medium ${isActive ? 'text-purple-700' : 'text-gray-600'}`}>
              {isActive ? 'AI quality detection active' : 'Quality inspection paused'}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {inspectionResults.map(category => (
          <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h4 className="font-semibold text-gray-900 mb-4">{category.category}</h4>
            
            <div className="space-y-3">
              {category.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(item.status)}
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-600">{item.details}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`text-lg font-bold ${getScoreColor(item.score)}`}>
                      {item.score}%
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
        <div className="flex items-center space-x-3 mb-3">
          <Award className="w-6 h-6 text-purple-600" />
          <h3 className="font-semibold text-purple-900">AI Quality Detection</h3>
        </div>
        <p className="text-sm text-purple-800 mb-4">
          Advanced machine learning algorithms automatically detect quality issues and compliance violations.
        </p>
        
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-purple-700">Crack detection</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-purple-700">Surface defect analysis</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-purple-700">Dimensional accuracy</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-purple-700">Code compliance check</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityInspection;
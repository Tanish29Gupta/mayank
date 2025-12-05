import React from 'react';
import { FileText, CheckCircle, Clock, AlertCircle, TrendingUp, Package, IndianRupee } from 'lucide-react';

interface AnalysisResultsProps {
  fileName: string;
  analysisComplete: boolean;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ fileName, analysisComplete }) => {
  const analysisSteps = [
    { id: 1, name: 'File Processing', status: 'completed', icon: FileText },
    { id: 2, name: 'Structure Analysis', status: 'completed', icon: TrendingUp },
    { id: 3, name: 'Material Detection', status: analysisComplete ? 'completed' : 'in-progress', icon: Package },
    { id: 4, name: 'Cost Estimation', status: analysisComplete ? 'completed' : 'pending', icon: IndianRupee },
  ];

  const getStatusIcon = (status: string, StepIcon: React.ComponentType<any>) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
      default:
        return <StepIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'in-progress':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'pending':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const results = {
    totalArea: '2,450 m²',
    estimatedCost: '₹125,000',
    materials: [
      { name: 'Concrete', quantity: '85 m³', cost: '₹4,250' },
      { name: 'Steel Beams', quantity: '25 pieces', cost: '₹12,500' },
      { name: 'Ceramic Tiles', quantity: '450 m²', cost: '₹13,500' },
      { name: 'Aluminum Windows', quantity: '18 pieces', cost: '₹9,000' },
    ],
    recommendations: [
      'Consider using high-grade steel for better structural integrity',
      'Optimize concrete usage by 15% through design modifications',
      'Bulk purchase of tiles can reduce costs by ₹2,000',
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Analysis Results</h3>
          <p className="text-sm text-gray-600">File: {fileName}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${analysisComplete ? 'text-green-600 bg-green-50' : 'text-blue-600 bg-blue-50'
          }`}>
          {analysisComplete ? 'Analysis Complete' : 'Processing...'}
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {analysisSteps.map((step) => (
          <div key={step.id} className="flex items-center space-x-4">
            <div className={`w-10 h-10 rounded-full border flex items-center justify-center ${getStatusColor(step.status)}`}>
              {getStatusIcon(step.status, step.icon)}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{step.name}</h4>
              <span className={`text-sm capitalize ${getStatusColor(step.status).split(' ')[0]}`}>
                {step.status.replace('-', ' ')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {analysisComplete && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{results.totalArea}</p>
              <p className="text-sm text-gray-600">Total Area</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{results.estimatedCost}</p>
              <p className="text-sm text-gray-600">Estimated Cost</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Material Requirements</h4>
            <div className="space-y-2">
              {results.materials.map((material, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{material.name}</p>
                    <p className="text-sm text-gray-600">{material.quantity}</p>
                  </div>
                  <p className="font-medium text-gray-900">{material.cost}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">AI Recommendations</h4>
            <div className="space-y-2">
              {results.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Save to Project
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisResults;
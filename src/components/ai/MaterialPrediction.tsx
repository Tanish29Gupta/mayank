import React from 'react';
import { TrendingUp, Package, AlertCircle } from 'lucide-react';

const MaterialPrediction: React.FC = () => {
  const predictions = [
    {
      material: 'Steel Prices',
      trend: 'increasing',
      percentage: 8.5,
      timeframe: 'next 3 months',
      confidence: 85,
      impact: 'high',
    },
    {
      material: 'Concrete Costs',
      trend: 'stable',
      percentage: 2.1,
      timeframe: 'next 2 months',
      confidence: 92,
      impact: 'low',
    },
    {
      material: 'Labor Rates',
      trend: 'increasing',
      percentage: 12.3,
      timeframe: 'next 6 months',
      confidence: 78,
      impact: 'high',
    },
  ];

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return 'text-red-600 bg-red-50';
      case 'decreasing':
        return 'text-green-600 bg-green-50';
      case 'stable':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-orange-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-4">
        <TrendingUp className="w-6 h-6 text-orange-500" />
        <h3 className="text-lg font-semibold text-gray-900">Market Predictions</h3>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">
        AI-powered insights on material costs and market trends
      </p>
      
      <div className="space-y-4">
        {predictions.map((prediction, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">{prediction.material}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTrendColor(prediction.trend)}`}>
                {prediction.trend}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Change</p>
                <p className={`font-medium ${prediction.trend === 'increasing' ? 'text-red-600' : prediction.trend === 'decreasing' ? 'text-green-600' : 'text-blue-600'}`}>
                  {prediction.trend === 'decreasing' ? '-' : '+'}{prediction.percentage}%
                </p>
              </div>
              <div>
                <p className="text-gray-600">Confidence</p>
                <p className="font-medium">{prediction.confidence}%</p>
              </div>
            </div>
            
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-gray-500">Timeframe: {prediction.timeframe}</span>
              <span className={`font-medium ${getImpactColor(prediction.impact)}`}>
                {prediction.impact} impact
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-200 flex items-start space-x-2">
        <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-orange-800">Recommendation</p>
          <p className="text-xs text-orange-700">Consider bulk purchasing steel materials before prices increase by 8.5%</p>
        </div>
      </div>
    </div>
  );
};

export default MaterialPrediction;
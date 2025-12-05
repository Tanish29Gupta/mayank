import React from 'react';
import { PieChart } from 'lucide-react';

interface BudgetBreakdownProps {
  selectedProject: string;
}

const BudgetBreakdown: React.FC<BudgetBreakdownProps> = ({ selectedProject }) => {
  const categories = [
    { name: 'Materials', budgeted: 450000, spent: 320000, color: 'bg-blue-500' },
    { name: 'Labor', budgeted: 380000, spent: 280000, color: 'bg-green-500' },
    { name: 'Equipment', budgeted: 250000, spent: 180000, color: 'bg-orange-500' },
    { name: 'Permits & Fees', budgeted: 120000, spent: 95000, color: 'bg-purple-500' },
    { name: 'Utilities', budgeted: 80000, spent: 65000, color: 'bg-red-500' },
    { name: 'Contingency', budgeted: 200000, spent: 45000, color: 'bg-gray-500' },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getPercentage = (spent: number, budgeted: number) => {
    return Math.round((spent / budgeted) * 100);
  };

  const getStatusColor = (percentage: number) => {
    if (percentage > 90) return 'text-red-600';
    if (percentage > 75) return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Budget Breakdown</h3>
        <PieChart className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-6">
        {categories.map((category, index) => {
          const percentage = getPercentage(category.spent, category.budgeted);
          const remaining = category.budgeted - category.spent;

          return (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${category.color}`}></div>
                  <span className="font-medium text-gray-900">{category.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {formatCurrency(category.spent)} / {formatCurrency(category.budgeted)}
                  </div>
                  <div className={`text-xs ${getStatusColor(percentage)}`}>
                    {percentage}% used
                  </div>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${category.color}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-600">
                <span>Remaining: {formatCurrency(remaining)}</span>
                {percentage > 100 && (
                  <span className="text-red-600 font-medium">
                    Over budget by {formatCurrency(category.spent - category.budgeted)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(categories.reduce((sum, cat) => sum + cat.spent, 0))}
            </p>
            <p className="text-sm text-gray-600">Total Spent</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(categories.reduce((sum, cat) => sum + (cat.budgeted - cat.spent), 0))}
            </p>
            <p className="text-sm text-gray-600">Remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetBreakdown;
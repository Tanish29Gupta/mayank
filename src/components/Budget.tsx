import React, { useState } from 'react';
import { IndianRupee, TrendingUp, TrendingDown, Plus, Download, Filter } from 'lucide-react';
import BudgetOverview from './budget/BudgetOverview';
import BudgetBreakdown from './budget/BudgetBreakdown';
import BudgetAlerts from './budget/BudgetAlerts';

const Budget: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState('all');

  const projects = [
    { id: 'all', name: 'All Projects' },
    { id: '1', name: 'Marina Bay Tower' },
    { id: '2', name: 'Green Valley Resort' },
    { id: '3', name: 'Tech Campus Phase 2' },
    { id: '4', name: 'Luxury Apartments' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Budget Planning</h2>
          <p className="text-gray-600 mt-1">Track and manage project budgets and expenses</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            {projects.map(project => (
              <option key={project.id} value={project.id}>{project.name}</option>
            ))}
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Add Expense</span>
          </button>
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <BudgetOverview selectedProject={selectedProject} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BudgetBreakdown selectedProject={selectedProject} />
        </div>
        <div>
          <BudgetAlerts />
        </div>
      </div>
    </div>
  );
};

export default Budget;
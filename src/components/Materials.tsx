import React, { useState } from 'react';
import { Package, Search, Filter, Plus, Download, Truck } from 'lucide-react';
import MaterialList from './materials/MaterialList';
import MaterialRequirements from './materials/MaterialRequirements';
import MaterialInventory from './materials/MaterialInventory';

const Materials: React.FC = () => {
  const [activeTab, setActiveTab] = useState('requirements');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'requirements', label: 'Requirements', icon: Package },
    { id: 'inventory', label: 'Inventory', icon: Truck },
    { id: 'orders', label: 'Orders', icon: Plus },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Material Management</h2>
          <p className="text-gray-600 mt-1">Track materials, inventory, and generate requirements</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Generate Requirements</span>
          </button>
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-1">
        <div className="flex items-center space-x-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search materials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
            <option>All Projects</option>
            <option>Marina Bay Tower</option>
            <option>Green Valley Resort</option>
            <option>Tech Campus Phase 2</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {activeTab === 'requirements' && <MaterialRequirements searchTerm={searchTerm} />}
        {activeTab === 'inventory' && <MaterialInventory searchTerm={searchTerm} />}
        {activeTab === 'orders' && <MaterialList searchTerm={searchTerm} />}
      </div>
    </div>
  );
};

export default Materials;
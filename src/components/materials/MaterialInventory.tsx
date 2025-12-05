import React from 'react';
import { Package, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

interface MaterialInventoryProps {
  searchTerm: string;
}

const MaterialInventory: React.FC<MaterialInventoryProps> = ({ searchTerm }) => {
  const inventory = [
    {
      id: 1,
      name: 'Steel Beams (I-Beam 300mm)',
      category: 'Structural',
      currentStock: 75,
      minStock: 50,
      maxStock: 200,
      unit: 'pcs',
      location: 'Warehouse A',
      lastUpdated: '2025-01-10',
      status: 'in-stock',
      value: 22500,
    },
    {
      id: 2,
      name: 'Concrete (Grade C40)',
      category: 'Materials',
      currentStock: 15,
      minStock: 100,
      maxStock: 500,
      unit: 'm³',
      location: 'Site Storage',
      lastUpdated: '2025-01-08',
      status: 'low-stock',
      value: 750,
    },
    {
      id: 3,
      name: 'Ceramic Tiles',
      category: 'Finishing',
      currentStock: 450,
      minStock: 200,
      maxStock: 1000,
      unit: 'm²',
      location: 'Warehouse B',
      lastUpdated: '2025-01-12',
      status: 'in-stock',
      value: 13500,
    },
    {
      id: 4,
      name: 'Aluminum Windows',
      category: 'Fixtures',
      currentStock: 5,
      minStock: 20,
      maxStock: 100,
      unit: 'pcs',
      location: 'Warehouse A',
      lastUpdated: '2025-01-09',
      status: 'critical',
      value: 2500,
    },
  ];

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'low-stock':
        return <TrendingDown className="w-4 h-4 text-orange-500" />;
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'low-stock':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'critical':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStockPercentage = (current: number, min: number, max: number) => {
    return Math.round((current / max) * 100);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Current Inventory</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            In Stock
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
            Low Stock
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
            Critical
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Total Items</p>
              <p className="text-2xl font-bold text-blue-700">{filteredInventory.length}</p>
            </div>
            <Package className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Total Value</p>
              <p className="text-2xl font-bold text-green-700">
                {formatCurrency(filteredInventory.reduce((sum, item) => sum + item.value, 0))}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Low Stock Alert</p>
              <p className="text-2xl font-bold text-red-700">
                {filteredInventory.filter(item => item.status !== 'in-stock').length}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredInventory.map(item => {
          const stockPercentage = getStockPercentage(item.currentStock, item.minStock, item.maxStock);
          
          return (
            <div key={item.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg ${getStatusColor(item.status)} flex items-center justify-center`}>
                    {getStatusIcon(item.status)}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.category} • {item.location}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                  {item.status.replace('-', ' ')}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500">Current Stock</p>
                  <p className="font-medium">{item.currentStock.toLocaleString()} {item.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Min Stock</p>
                  <p className="font-medium">{item.minStock.toLocaleString()} {item.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Max Stock</p>
                  <p className="font-medium">{item.maxStock.toLocaleString()} {item.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Value</p>
                  <p className="font-medium">{formatCurrency(item.value)}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Stock Level</span>
                  <span className="font-medium">{stockPercentage}% of capacity</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      item.status === 'critical' ? 'bg-red-500' :
                      item.status === 'low-stock' ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500">Last updated: {item.lastUpdated}</p>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Update Stock
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MaterialInventory;
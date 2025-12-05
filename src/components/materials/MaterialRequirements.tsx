import React from 'react';
import { Package, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface MaterialRequirementsProps {
  searchTerm: string;
}

const MaterialRequirements: React.FC<MaterialRequirementsProps> = ({ searchTerm }) => {
  const materials = [
    {
      id: 1,
      name: 'Steel Beams (I-Beam 300mm)',
      project: 'Marina Bay Tower',
      quantity: 150,
      unit: 'pcs',
      estimatedCost: 45000,
      supplier: 'Emirates Steel',
      status: 'pending',
      priority: 'high',
      requiredDate: '2025-02-01',
    },
    {
      id: 2,
      name: 'Concrete (Grade C40)',
      project: 'Green Valley Resort',
      quantity: 2500,
      unit: 'm³',
      estimatedCost: 125000,
      supplier: 'UAE Cement',
      status: 'ordered',
      priority: 'high',
      requiredDate: '2025-01-25',
    },
    {
      id: 3,
      name: 'Ceramic Tiles',
      project: 'Tech Campus Phase 2',
      quantity: 800,
      unit: 'm²',
      estimatedCost: 24000,
      supplier: 'RAK Ceramics',
      status: 'approved',
      priority: 'medium',
      requiredDate: '2025-02-15',
    },
    {
      id: 4,
      name: 'Aluminum Windows',
      project: 'Marina Bay Tower',
      quantity: 120,
      unit: 'pcs',
      estimatedCost: 60000,
      supplier: 'Gulf Aluminum',
      status: 'pending',
      priority: 'medium',
      requiredDate: '2025-03-01',
    },
  ];

  const filteredMaterials = materials.filter(material =>
    material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'ordered':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'ordered':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'pending':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'medium':
        return 'text-orange-600 bg-orange-50';
      case 'low':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Material Requirements</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span className="flex items-center">
            <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
            High Priority
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
            Medium Priority
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-900">Material</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Quantity</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Cost</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Supplier</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Required Date</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMaterials.map(material => (
              <tr key={material.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getPriorityColor(material.priority)}`}>
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{material.name}</p>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getPriorityColor(material.priority)}`}>
                        {material.priority} priority
                      </span>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">{material.project}</td>
                <td className="py-4 px-4 text-sm text-gray-900">
                  {material.quantity.toLocaleString()} {material.unit}
                </td>
                <td className="py-4 px-4 text-sm font-medium text-gray-900">
                  {formatCurrency(material.estimatedCost)}
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">{material.supplier}</td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(material.status)}`}>
                    {getStatusIcon(material.status)}
                    <span>{material.status}</span>
                  </span>
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">{material.requiredDate}</td>
                <td className="py-4 px-4">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaterialRequirements;
import React from 'react';
import { Package, Truck, Calendar, IndianRupee } from 'lucide-react';

interface MaterialListProps {
  searchTerm: string;
}

const MaterialList: React.FC<MaterialListProps> = ({ searchTerm }) => {
  const orders = [
    {
      id: 1,
      orderNumber: 'ORD-2025-001',
      supplier: 'Emirates Steel',
      items: 3,
      totalValue: 45000,
      orderDate: '2025-01-08',
      expectedDelivery: '2025-01-22',
      status: 'confirmed',
      project: 'Marina Bay Tower',
    },
    {
      id: 2,
      orderNumber: 'ORD-2025-002',
      supplier: 'UAE Cement',
      items: 1,
      totalValue: 125000,
      orderDate: '2025-01-10',
      expectedDelivery: '2025-01-25',
      status: 'in-transit',
      project: 'Green Valley Resort',
    },
    {
      id: 3,
      orderNumber: 'ORD-2025-003',
      supplier: 'RAK Ceramics',
      items: 2,
      totalValue: 24000,
      orderDate: '2025-01-12',
      expectedDelivery: '2025-02-15',
      status: 'pending',
      project: 'Tech Campus Phase 2',
    },
  ];

  const filteredOrders = orders.filter(order =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'in-transit':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'delivered':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'pending':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Package className="w-4 h-4 text-blue-500" />;
      case 'in-transit':
        return <Truck className="w-4 h-4 text-orange-500" />;
      case 'delivered':
        return <Package className="w-4 h-4 text-green-500" />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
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
        <h3 className="text-lg font-semibold text-gray-900">Material Orders</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span className="flex items-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            Confirmed
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
            In Transit
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map(order => (
          <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg ${getStatusColor(order.status)} flex items-center justify-center`}>
                  {getStatusIcon(order.status)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{order.orderNumber}</h4>
                  <p className="text-sm text-gray-600">{order.supplier}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(order.status)}`}>
                {order.status.replace('-', ' ')}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Items</p>
                  <p className="font-medium">{order.items}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <IndianRupee className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Total Value</p>
                  <p className="font-medium">{formatCurrency(order.totalValue)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Order Date</p>
                  <p className="font-medium">{order.orderDate}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Expected Delivery</p>
                  <p className="font-medium">{order.expectedDelivery}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-600">Project: <span className="font-medium">{order.project}</span></p>
              <div className="flex items-center space-x-2">
                <button className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Track Order
                </button>
                <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaterialList;
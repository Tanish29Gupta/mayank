import React, { useState } from 'react';
import { Users, Star, MapPin, Phone, Plus, Search } from 'lucide-react';
import VendorCard from './vendors/VendorCard';
import VendorModal from './vendors/VendorModal';

const Vendors: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const vendors = [
    {
      id: 1,
      name: 'Emirates Steel Industries',
      category: 'Materials',
      rating: 4.8,
      reviewCount: 156,
      location: 'Dubai, UAE',
      phone: '+971-4-XXX-XXXX',
      email: 'info@emiratessteel.ae',
      specialties: ['Steel Beams', 'Structural Steel', 'Reinforcement'],
      activeProjects: 3,
      totalProjects: 28,
      reliability: 95,
      costRating: 4.2,
      qualityRating: 4.9,
      image: 'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 2,
      name: 'UAE Concrete Solutions',
      category: 'Materials',
      rating: 4.6,
      reviewCount: 89,
      location: 'Abu Dhabi, UAE',
      phone: '+971-2-XXX-XXXX',
      email: 'sales@uaeconcrete.com',
      specialties: ['Ready Mix Concrete', 'Precast Elements', 'Concrete Pumping'],
      activeProjects: 2,
      totalProjects: 45,
      reliability: 92,
      costRating: 4.5,
      qualityRating: 4.4,
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 3,
      name: 'Gulf Construction Services',
      category: 'Labor',
      rating: 4.7,
      reviewCount: 203,
      location: 'Sharjah, UAE',
      phone: '+971-6-XXX-XXXX',
      email: 'hr@gulfconstruction.ae',
      specialties: ['General Labor', 'Skilled Workers', 'Project Management'],
      activeProjects: 5,
      totalProjects: 67,
      reliability: 88,
      costRating: 4.0,
      qualityRating: 4.8,
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      name: 'Premium Fixtures LLC',
      category: 'Equipment',
      rating: 4.9,
      reviewCount: 67,
      location: 'Dubai, UAE',
      phone: '+971-4-XXX-XXXX',
      email: 'orders@premiumfixtures.ae',
      specialties: ['Aluminum Windows', 'Glass Facades', 'Door Systems'],
      activeProjects: 1,
      totalProjects: 23,
      reliability: 98,
      costRating: 3.8,
      qualityRating: 5.0,
      image: 'https://images.pexels.com/photos/323775/pexels-photo-323775.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || vendor.category.toLowerCase() === filterCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Vendor Management</h2>
          <p className="text-gray-600 mt-1">Manage suppliers and service providers</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Vendor</span>
        </button>
      </div>

      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search vendors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        >
          <option value="all">All Categories</option>
          <option value="materials">Materials</option>
          <option value="labor">Labor</option>
          <option value="equipment">Equipment</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredVendors.map(vendor => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>

      {showModal && (
        <VendorModal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default Vendors;
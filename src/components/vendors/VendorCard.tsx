import React from 'react';
import { Star, MapPin, Phone, Mail, TrendingUp, Award } from 'lucide-react';

interface Vendor {
  id: number;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  location: string;
  phone: string;
  email: string;
  specialties: string[];
  activeProjects: number;
  totalProjects: number;
  reliability: number;
  costRating: number;
  qualityRating: number;
  image: string;
}

interface VendorCardProps {
  vendor: Vendor;
}

const VendorCard: React.FC<VendorCardProps> = ({ vendor }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'materials':
        return 'bg-blue-100 text-blue-800';
      case 'labor':
        return 'bg-green-100 text-green-800';
      case 'equipment':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getReliabilityColor = (reliability: number) => {
    if (reliability >= 95) return 'text-green-600';
    if (reliability >= 85) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48">
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(vendor.category)}`}>
            {vendor.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {renderStars(vendor.rating)}
            </div>
            <span className="text-sm font-medium text-gray-900">
              {vendor.rating} ({vendor.reviewCount})
            </span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{vendor.name}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            {vendor.location}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-2 text-gray-400" />
            {vendor.phone}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="w-4 h-4 mr-2 text-gray-400" />
            {vendor.email}
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Specialties:</p>
          <div className="flex flex-wrap gap-2">
            {vendor.specialties.slice(0, 3).map((specialty, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {specialty}
              </span>
            ))}
            {vendor.specialties.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                +{vendor.specialties.length - 3} more
              </span>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">{vendor.activeProjects}</p>
            <p className="text-xs text-gray-600">Active</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">{vendor.totalProjects}</p>
            <p className="text-xs text-gray-600">Total</p>
          </div>
          <div className="text-center">
            <p className={`text-lg font-bold ${getReliabilityColor(vendor.reliability)}`}>
              {vendor.reliability}%
            </p>
            <p className="text-xs text-gray-600">Reliability</p>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Cost Rating</span>
            <div className="flex items-center">
              {renderStars(vendor.costRating)}
              <span className="ml-2 text-gray-900">{vendor.costRating}</span>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Quality Rating</span>
            <div className="flex items-center">
              {renderStars(vendor.qualityRating)}
              <span className="ml-2 text-gray-900">{vendor.qualityRating}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-600">
            <Award className="w-4 h-4 mr-1 text-gray-400" />
            Verified Vendor
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Contact
            </button>
            <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              View Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorCard;
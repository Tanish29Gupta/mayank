import React, { useState } from 'react';
import { FileText, Download, Eye, Upload, Plus, Search, Filter, Calendar, User } from 'lucide-react';

interface ProjectDocumentsProps {
  projectId: number;
}

const ProjectDocuments: React.FC<ProjectDocumentsProps> = ({ projectId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const documents = [
    {
      id: 1,
      name: 'Architectural Plans - Floor 1.dwg',
      category: 'drawings',
      size: '2.4 MB',
      uploadDate: '2024-03-15',
      uploadedBy: 'John Smith',
      version: '1.2',
      status: 'approved',
      type: 'dwg'
    },
    {
      id: 2,
      name: 'Structural Analysis Report.pdf',
      category: 'reports',
      size: '1.8 MB',
      uploadDate: '2024-03-18',
      uploadedBy: 'Mike Chen',
      version: '1.0',
      status: 'approved',
      type: 'pdf'
    },
    {
      id: 3,
      name: 'Material Specifications.xlsx',
      category: 'specifications',
      size: '456 KB',
      uploadDate: '2024-03-20',
      uploadedBy: 'Sarah Johnson',
      version: '2.1',
      status: 'pending',
      type: 'xlsx'
    },
    {
      id: 4,
      name: 'Site Survey Photos.zip',
      category: 'photos',
      size: '15.2 MB',
      uploadDate: '2024-03-22',
      uploadedBy: 'Emma Wilson',
      version: '1.0',
      status: 'approved',
      type: 'zip'
    },
    {
      id: 5,
      name: 'Building Permit Application.pdf',
      category: 'permits',
      size: '892 KB',
      uploadDate: '2024-03-25',
      uploadedBy: 'John Smith',
      version: '1.0',
      status: 'submitted',
      type: 'pdf'
    },
    {
      id: 6,
      name: 'Electrical Layout - Floor 2.dwg',
      category: 'drawings',
      size: '1.9 MB',
      uploadDate: '2024-03-28',
      uploadedBy: 'Mike Chen',
      version: '1.1',
      status: 'draft',
      type: 'dwg'
    },
    {
      id: 7,
      name: 'Budget Analysis Q1.xlsx',
      category: 'reports',
      size: '678 KB',
      uploadDate: '2024-04-01',
      uploadedBy: 'Sarah Johnson',
      version: '1.0',
      status: 'approved',
      type: 'xlsx'
    },
    {
      id: 8,
      name: 'Interior Design Mockups.psd',
      category: 'designs',
      size: '25.6 MB',
      uploadDate: '2024-04-05',
      uploadedBy: 'Emma Wilson',
      version: '2.0',
      status: 'review',
      type: 'psd'
    }
  ];

  const categories = ['all', ...Array.from(new Set(documents.map(doc => doc.category)))];
  
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return '📄';
      case 'dwg':
        return '📐';
      case 'xlsx':
        return '📊';
      case 'zip':
        return '📦';
      case 'psd':
        return '🎨';
      default:
        return '📄';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'pending':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'draft':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'review':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'submitted':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'drawings':
        return 'bg-blue-100 text-blue-800';
      case 'reports':
        return 'bg-green-100 text-green-800';
      case 'specifications':
        return 'bg-orange-100 text-orange-800';
      case 'photos':
        return 'bg-purple-100 text-purple-800';
      case 'permits':
        return 'bg-red-100 text-red-800';
      case 'designs':
        return 'bg-pink-100 text-pink-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Documents Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Project Documents</h2>
          <p className="text-gray-600 mt-1">{filteredDocuments.length} documents</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download All</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Document Categories Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {categories.slice(1).map(category => {
          const count = documents.filter(doc => doc.category === category).length;
          return (
            <div key={category} className="bg-white rounded-lg border border-gray-200 p-4 text-center">
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${getCategoryColor(category)}`}>
                {category}
              </div>
              <p className="text-2xl font-bold text-gray-900">{count}</p>
              <p className="text-xs text-gray-600">documents</p>
            </div>
          );
        })}
      </div>

      {/* Documents List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Document</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Category</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Size</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Uploaded</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map(document => (
                <tr key={document.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getFileIcon(document.type)}</span>
                      <div>
                        <p className="font-medium text-gray-900">{document.name}</p>
                        <p className="text-sm text-gray-600">Version {document.version}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(document.category)}`}>
                      {document.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">{document.size}</td>
                  <td className="py-4 px-6">
                    <div className="text-sm">
                      <div className="flex items-center space-x-1 text-gray-900">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(document.uploadDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-600 mt-1">
                        <User className="w-4 h-4" />
                        <span>{document.uploadedBy}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(document.status)}`}>
                      {document.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload New Document</h3>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">Drop files here to upload</h4>
          <p className="text-gray-600 mb-4">or click to browse from your computer</p>
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 mx-auto">
            <FileText className="w-4 h-4" />
            <span>Choose Files</span>
          </button>
          
          <div className="mt-4 text-sm text-gray-500">
            <p>Supported formats: PDF, DWG, DXF, XLSX, ZIP, PSD</p>
            <p>Maximum file size: 50MB per file</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Document Activity</h3>
        
        <div className="space-y-3">
          {[
            { action: 'uploaded', document: 'Interior Design Mockups.psd', user: 'Emma Wilson', time: '2 hours ago' },
            { action: 'approved', document: 'Budget Analysis Q1.xlsx', user: 'Sarah Johnson', time: '4 hours ago' },
            { action: 'updated', document: 'Electrical Layout - Floor 2.dwg', user: 'Mike Chen', time: '1 day ago' },
            { action: 'downloaded', document: 'Structural Analysis Report.pdf', user: 'John Smith', time: '2 days ago' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.action === 'uploaded' ? 'bg-blue-500' :
                  activity.action === 'approved' ? 'bg-green-500' :
                  activity.action === 'updated' ? 'bg-orange-500' : 'bg-gray-500'
                }`}></div>
                <span className="text-sm text-gray-900">
                  <strong>{activity.user}</strong> {activity.action} <strong>{activity.document}</strong>
                </span>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDocuments;
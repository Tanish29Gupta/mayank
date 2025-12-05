import React, { useState } from 'react';
import { Brain, Upload, FileText, Zap, Download, Eye } from 'lucide-react';
import FileUpload from './ai/FileUpload';
import AnalysisResults from './ai/AnalysisResults';
import MaterialPrediction from './ai/MaterialPrediction';

const AIAnalysis: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    // Simulate analysis delay
    setTimeout(() => {
      setAnalysisComplete(true);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">AI Analysis</h2>
          <p className="text-gray-600 mt-1">Upload AutoCAD files for intelligent project analysis</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Eye className="w-5 h-5" />
            <span>View History</span>
          </button>
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export Results</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {!uploadedFile ? (
            <FileUpload onFileUpload={handleFileUpload} />
          ) : (
            <AnalysisResults 
              fileName={uploadedFile.name}
              analysisComplete={analysisComplete}
            />
          )}
        </div>
        
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">AI Features</h3>
                <p className="text-sm text-gray-600">Powered by advanced ML</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-700">Material quantity estimation</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-700">Cost prediction analysis</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-700">Structural optimization</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-700">Vendor recommendations</span>
              </div>
            </div>
          </div>
          
          {analysisComplete && (
            <MaterialPrediction />
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;
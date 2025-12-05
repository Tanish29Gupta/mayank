import React, { useState, useRef } from 'react';
import { Camera, Upload, Eye, Zap, Download, Play, Pause, RotateCcw } from 'lucide-react';
import SiteMonitoring from './vision/SiteMonitoring';
import ProgressAnalysis from './vision/ProgressAnalysis';
import QualityInspection from './vision/QualityInspection';

const VisionTracking: React.FC = () => {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [isRecording, setIsRecording] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const tabs = [
    { id: 'monitoring', label: 'Site Monitoring', icon: Camera },
    { id: 'progress', label: 'Progress Analysis', icon: Eye },
    { id: 'quality', label: 'Quality Inspection', icon: Zap },
  ];

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 },
        audio: false 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const toggleRecording = () => {
    if (!isRecording) {
      startCamera();
    } else {
      stopCamera();
    }
    setIsRecording(!isRecording);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Vision Tracking</h2>
          <p className="text-gray-600 mt-1">AI-powered visual monitoring and progress tracking</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleRecording}
            className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
              isRecording
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isRecording ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isRecording ? 'Stop Camera' : 'Start Camera'}</span>
          </button>
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export Report</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Live Camera Feed</h3>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <span className={`text-sm ${isRecording ? 'text-green-600' : 'text-gray-600'}`}>
                  {isRecording ? 'Live' : 'Offline'}
                </span>
              </div>
            </div>
            
            <div className="relative bg-gray-900 rounded-lg overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                muted
                className="w-full h-64 lg:h-80 object-cover"
              />
              {!isRecording && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800/75">
                  <div className="text-center text-white">
                    <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium">Camera Offline</p>
                    <p className="text-sm opacity-75">Click "Start Camera" to begin monitoring</p>
                  </div>
                </div>
              )}
              
              {isRecording && (
                <div className="absolute top-4 left-4 flex items-center space-x-4">
                  <div className="bg-black/50 px-3 py-1 rounded-full flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-white text-sm">Recording</span>
                  </div>
                  <div className="bg-black/50 px-3 py-1 rounded-full text-white text-sm">
                    AI Analysis: Active
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              <button className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload Image</span>
              </button>
              <button className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Eye className="w-4 h-4" />
                <span className="text-sm">Analyze Frame</span>
              </button>
              <button className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <RotateCcw className="w-4 h-4" />
                <span className="text-sm">Reset View</span>
              </button>
            </div>
          </div>
        </div>

        <div>
          {activeTab === 'monitoring' && <SiteMonitoring isActive={isRecording} />}
          {activeTab === 'progress' && <ProgressAnalysis isActive={isRecording} />}
          {activeTab === 'quality' && <QualityInspection isActive={isRecording} />}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {activeTab === 'monitoring' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Monitoring Events</h3>
            <div className="space-y-3">
              {[
                { time: '14:30', event: 'Workers detected at site entrance', type: 'info' },
                { time: '14:15', event: 'Safety equipment compliance verified', type: 'success' },
                { time: '13:45', event: 'Material delivery truck arrived', type: 'info' },
                { time: '13:20', event: 'Foundation work progress: 85% complete', type: 'success' },
              ].map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      event.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                    }`}></div>
                    <span className="text-sm text-gray-900">{event.event}</span>
                  </div>
                  <span className="text-sm text-gray-500">{event.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Analysis Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-700">87%</p>
                <p className="text-sm text-gray-600">Foundation Complete</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-700">34%</p>
                <p className="text-sm text-gray-600">Structural Progress</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-700">12%</p>
                <p className="text-sm text-gray-600">Finishing Work</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Inspection Results</h3>
            <div className="space-y-3">
              {[
                { item: 'Concrete Pour Quality', status: 'Passed', score: 95 },
                { item: 'Steel Beam Alignment', status: 'Passed', score: 88 },
                { item: 'Safety Compliance', status: 'Warning', score: 76 },
                { item: 'Material Storage', status: 'Passed', score: 92 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <span className="font-medium text-gray-900">{item.item}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-600">Score: {item.score}%</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Passed' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisionTracking;
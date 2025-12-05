import React, { useState } from 'react';
import { Home, FolderOpen, IndianRupee, Package, Users, Brain, Camera, Upload, Settings } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import ProjectDetails from './components/ProjectDetails';
import Budget from './components/Budget';
import Materials from './components/Materials';
import Vendors from './components/Vendors';
import AIAnalysis from './components/AIAnalysis';
import VisionTracking from './components/VisionTracking';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'budget', label: 'Budget Planning', icon: IndianRupee },
    { id: 'materials', label: 'Materials', icon: Package },
    { id: 'vendors', label: 'Vendors', icon: Users },
    { id: 'ai-analysis', label: 'AI Analysis', icon: Brain },
    { id: 'vision-tracking', label: 'Vision Tracking', icon: Camera },
  ];

  const handleProjectSelect = (projectId: number) => {
    setSelectedProjectId(projectId);
    setActiveTab('project-details');
  };

  const handleBackToProjects = () => {
    setSelectedProjectId(null);
    setActiveTab('projects');
  };

  const renderContent = () => {
    if (activeTab === 'project-details' && selectedProjectId) {
      return <ProjectDetails projectId={selectedProjectId} onBack={handleBackToProjects} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'projects':
        return <Projects onProjectSelect={handleProjectSelect} />;
      case 'budget':
        return <Budget />;
      case 'materials':
        return <Materials />;
      case 'vendors':
        return <Vendors />;
      case 'ai-analysis':
        return <AIAnalysis />;
      case 'vision-tracking':
        return <VisionTracking />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  // Don't show sidebar and header for project details page
  if (activeTab === 'project-details' && selectedProjectId) {
    return (
      <div className="min-h-screen bg-gray-50">
        {renderContent()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        navigationItems={navigationItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
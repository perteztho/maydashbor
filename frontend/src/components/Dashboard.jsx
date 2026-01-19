import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ModuleCard } from './ModuleCard';
import { BottomBar } from './BottomBar';
import { BackgroundBlobs } from './BackgroundBlobs';
import { 
  Flame, 
  Users, 
  Calendar, 
  FileText, 
  Camera, 
  Map 
} from 'lucide-react';

const modules = [
  {
    id: 'supply',
    title: 'Supply Inventory',
    description: 'Manage supplies and inventory',
    icon: Flame,
    gradient: 'var(--gradient-cyan)',
    features: ['Track items', 'Stock levels', 'Categories']
  },
  {
    id: 'contacts',
    title: 'Contact Directory',
    description: 'Browse contact information',
    icon: Users,
    gradient: 'var(--gradient-green)',
    features: ['Staff directory', 'Departments', 'Quick search']
  },
  {
    id: 'calendar',
    title: 'Calendar Management',
    description: 'View events and schedules',
    icon: Calendar,
    gradient: 'var(--gradient-purple)',
    features: ['Event calendar', 'Schedules', 'Planning']
  },
  {
    id: 'documents',
    title: 'Document Management',
    description: 'Access documents',
    icon: FileText,
    gradient: 'var(--gradient-orange)',
    features: ['File access', 'Offline support', 'Organization']
  },
  {
    id: 'photos',
    title: 'Photo Documentation',
    description: 'Browse photo gallery',
    icon: Camera,
    gradient: 'var(--gradient-pink)',
    features: ['Photo gallery', 'Media files', 'Documentation']
  },
  {
    id: 'maps',
    title: 'Maps',
    description: 'View maps and locations',
    icon: Map,
    gradient: 'var(--gradient-teal)',
    features: ['Map viewer', 'Locations', 'Offline maps']
  }
];

export const Dashboard = ({ onOpenModule }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Blobs */}
      <BackgroundBlobs />
      
      {/* Main Layout */}
      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar - Hidden on Dashboard */}
        {/* <Sidebar /> */}
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header 
            isDarkMode={isDarkMode} 
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
          />
          
          {/* Dashboard Content */}
          <main className="flex-1 p-6 sm:p-8 lg:p-12">
            <div className="max-w-7xl mx-auto">
              {/* Module Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {modules.map((module) => (
                  <ModuleCard key={module.id} {...module} onOpen={onOpenModule} />
                ))}
              </div>
            </div>
          </main>
          
          {/* Bottom Action Bar */}
          <BottomBar isOnline={isOnline} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import { Moon, Sun, Bell, Package, ShoppingBag, Globe, Cloud } from 'lucide-react';

export const Header = ({ isDarkMode, onToggleDarkMode }) => {
  const [notificationCount] = useState(1);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/90 border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-6 sm:px-8 lg:px-12 py-4 max-w-7xl mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg bg-gradient-to-br from-blue-600 to-emerald-500 transition-all duration-300 hover:scale-105">
            MDR
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
              MDRRMO Pio Duran
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              File Inventory & Management System
            </p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2.5 rounded-xl hover:bg-accent/50 transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-300 drop-shadow-glow" />
            ) : (
              <Moon className="h-5 w-5 text-gray-700 drop-shadow-glow" />
            )}
          </button>
          
          {/* Notification Bell */}
          <button
            className="p-2.5 rounded-xl hover:bg-accent/50 relative transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300 drop-shadow-glow" />
            {notificationCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 h-5 w-5 flex items-center justify-center p-0 text-[10px] rounded-full bg-red-500 text-white font-bold animate-bounce">
                {notificationCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export const BottomBar = () => {
  return (
    <div className="sticky bottom-0 z-40 backdrop-blur-2xl bg-background/95 border-t border-border shadow-2xl">
      <div className="flex items-center justify-center px-6 sm:px-8 lg:px-12 py-4 max-w-7xl mx-auto">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 MDRRMO Pio Duran | All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const buttons = [
    {
      id: 'logo-collection',
      title: 'Logo Collection',
      icon: Package,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'procurement',
      title: 'Procurement',
      icon: ShoppingBag,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'typhoon-dashboard',
      title: 'Typhoon Dashboard',
      icon: Cloud,
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 'visit-website',
      title: 'Visit Website',
      icon: Globe,
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const handleButtonClick = (id) => {
    console.log(`Button clicked: ${id}`);
    // Add your navigation logic here
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 to-emerald-50'}`}>
      <Header isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />
      
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-500 relative z-10">
              Modern Inventory Management
            </h2>
          </div>
          
          <p className={`mt-6 text-lg max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            A cutting-edge solution for the Municipal Disaster Risk Reduction and Management Office of Pio Duran. 
            Experience seamless file management with our responsive and intuitive interface.
          </p>
          
          {/* Modern Buttons Grid */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
            {buttons.map((button) => {
              const IconComponent = button.icon;
              return (
                <button
                  key={button.id}
                  onClick={() => handleButtonClick(button.id)}
                  className={`group relative p-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 hover:border-transparent transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl overflow-hidden`}
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${button.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  <div className="relative flex flex-col items-center text-center">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${button.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white text-lg group-hover:text-white transition-colors duration-300">
                      {button.title}
                    </h3>
                  </div>
                  
                  {/* Hover effect glow */}
                  <div className={`absolute -inset-px bg-gradient-to-r ${button.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}></div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
      
      <BottomBar />
    </div>
  );
}

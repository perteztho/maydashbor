import React, { useState } from 'react';
import { Moon, Sun, Bell } from 'lucide-react';

export const Header = ({ isDarkMode, onToggleDarkMode }) => {
  const [notificationCount] = useState(1);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/90 border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-6 sm:px-8 lg:px-12 py-4 max-w-7xl mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg bg-gradient-to-br from-blue-600 to-emerald-500">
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
            className="p-2 rounded-full hover:bg-accent transition-all duration-200 hover:scale-105"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-gray-700" />
            )}
          </button>
          
          {/* Notification Bell */}
          <button
            className="p-2 rounded-full hover:bg-accent relative transition-all duration-200 hover:scale-105"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] rounded-full bg-red-500 text-white font-bold animate-pulse">
                {notificationCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

// Default export for the complete App component
export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Header isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        <div className="text-center py-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Welcome to MDRRMO Pio Duran
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            This is a File Inventory & Management System designed to streamline document management 
            and improve operational efficiency for the Municipal Disaster Risk Reduction and Management Office.
          </p>
        </div>
      </main>
    </div>
  );
}

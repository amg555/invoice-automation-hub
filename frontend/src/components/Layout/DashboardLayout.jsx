import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans tracking-tight">
      {/* Sidebar - Fix width */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in transition-all">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

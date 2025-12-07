// MainLayout.jsx
import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import '../../styles/Layout.module.scss'

export const MainLayout = ({ children, onLogout, currentView, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="layout">
      <Navbar 
        onMenuClick={() => setSidebarOpen(true)}
        onLogout={onLogout}
      />

      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentView={currentView}
        onNavigate={onNavigate}
      />
      
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

import React, { useState } from 'react';
import { Navbar } from './components/layouts/Navbar';
import { Sidebar } from './components/layouts/Sidebar';
import { LoginPage } from './pages/Login';
import { DashboardPage } from './pages/Dashboard';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { useAuth } from './context/AuthContext';

export const App = () => {
  const { user, login, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = async (email, password) => {
    await login(email, password);
    setCurrentView('dashboard');
  };

  const handleLogout = () => { logout(); };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardPage />;
      case 'cotizaciones': return <PlaceholderPage title="Cotizaciones" />;
      case 'clientes': return <PlaceholderPage title="Clientes" />;
      case 'proveedores': return <PlaceholderPage title="Proveedores" />;
      case 'productos': return <PlaceholderPage title="Productos" />;
      case 'reportes': return <PlaceholderPage title="Reportes" />;
      default: return <DashboardPage />;
    }
  };

  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={() => setSidebarOpen(true)} onLogout={handleLogout} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} currentView={currentView} onNavigate={setCurrentView} />

      <main className="pt-20 lg:pl-64">
        <div className="p-6">{renderContent()}</div>
      </main>
    </div>
  );
};

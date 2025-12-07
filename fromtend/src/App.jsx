import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { MainLayout } from './components/layouts/Layout';

import Dashboard from './pages/Dashboard';
import Cotizaciones from './pages/Cotizaciones';
import CotizacionNueva from './pages/CotizacionNueva';
import CotizacionDetalle from './pages/CotizacionDetalle';
import Clientes from './pages/Clientes';
import Proveedores from './pages/Proveedores';
import Productos from './pages/Productos';
import { LoginPage } from './pages/Login';
import { FileBarChart } from 'lucide-react';
import './styles/App.scss';

function App() {
  const { user, login, logout } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [viewData, setViewData] = useState(null);

  const handleLogin = async (email, password) => {
    await login(email, password);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    logout();
    setCurrentView('dashboard');
    setViewData(null);
  };

  const handleNavigate = (view, data = null) => {
    setCurrentView(view);
    setViewData(data);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'cotizaciones':
        return <Cotizaciones onNavigate={handleNavigate} />;
      case 'cotizacion-nueva':
        return <CotizacionNueva onNavigate={handleNavigate} editData={viewData} />;
      case 'cotizacion-detalle':
        return <CotizacionDetalle cotizacion={viewData} onNavigate={handleNavigate} />;
      case 'clientes':
        return <Clientes />;
      case 'proveedores':
        return <Proveedores />;
      case 'productos':
        return <Productos />;
      case 'reportes':
        return (
          <div>
            <h1 className="page-title">Reportes</h1>
            <div className="placeholder-card">
              <FileBarChart size={64} className="placeholder-icon" />
              <p className="placeholder-text">Sección en desarrollo</p>
            </div>
          </div>
        );
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  // Si no hay usuario → login
  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <MainLayout 
      onLogout={handleLogout}
      currentView={currentView}
      onNavigate={handleNavigate}
    >
      {renderContent()}
    </MainLayout>
  );
}

export default App;

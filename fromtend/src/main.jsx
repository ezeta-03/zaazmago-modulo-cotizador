import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from './context/AuthContext';
import App from './App';   // 👈 CORREGIDO
import './styles/App.scss';
import './styles/Layout.module.scss';
import './styles/Navbar.module.scss';
import './styles/Sidebar.module.scss';
import './styles/Login.module.scss';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

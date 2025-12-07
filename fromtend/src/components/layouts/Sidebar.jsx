import React from 'react';
import { X, LayoutDashboard, FileText, Users, Package, ShoppingCart, FileBarChart } from 'lucide-react';
import styles from '../../styles//Sidebar.module.scss';

export const Sidebar = ({ isOpen, onClose, currentView, onNavigate }) => {
  
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'cotizaciones', icon: FileText, label: 'Cotizaciones' },
    { id: 'clientes', icon: Users, label: 'Clientes' },
    { id: 'proveedores', icon: ShoppingCart, label: 'Proveedores' },
    { id: 'productos', icon: Package, label: 'Productos' },
    { id: 'reportes', icon: FileBarChart, label: 'Reportes' },
  ];

  const handleClick = (id) => {
    onNavigate(id);
    onClose();
  };

  return (
    <>
      {isOpen && <div className={styles.sidebarOverlay} onClick={onClose}></div>}

      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>

        <button className={styles.sidebarClose} onClick={onClose}>
          <X size={22} />
        </button>

        <ul className={styles.sidebarMenu}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;

            return (
              <li key={item.id}>
                <button
                  className={`${styles.sidebarItem} ${active ? styles.sidebarItemActive : ''}`}
                  onClick={() => handleClick(item.id)}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
};

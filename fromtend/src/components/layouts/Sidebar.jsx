import React from 'react';
import { X, LayoutDashboard, FileText, Users, Package, ShoppingCart, FileBarChart } from 'lucide-react';
import styles from '../../styles/Sidebar.module.scss';

export const Sidebar = ({ isOpen, onClose, currentView, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'cotizaciones', icon: FileText, label: 'Cotizaciones' },
    { id: 'clientes', icon: Users, label: 'Clientes' },
    { id: 'proveedores', icon: ShoppingCart, label: 'Proveedores' },
    { id: 'productos', icon: Package, label: 'Productos' },
    { id: 'reportes', icon: FileBarChart, label: 'Reportes' },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    onClose();
  };

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.inner}>
          <button onClick={onClose} className={styles.closeButton}>
            <X size={24} />
          </button>
          <ul className={styles.menuList}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`${styles.menuItem} ${isActive ? styles.active : ''}`}
                  >
                    <Icon size={20} />
                    <span className={styles.label}>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </>
  );
};

import React from 'react';
import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from '../../styles/Navbar.module.scss';

export const Navbar = ({ onMenuClick, onLogout }) => {
  const { user } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.left}>
          <button onClick={onMenuClick} className={styles.menuButton}>
            <Menu size={24} />
          </button>
          <h1 className={styles.title}>Sistema de Cotización</h1>
        </div>

        <div className={styles.right}>
          <div className={styles.userInfo}>
            <p className={styles.userName}>{user?.nombre}</p>
            <p className={styles.userRole}>{user?.rol}</p>
          </div>
          <button onClick={onLogout} className={styles.logoutButton}>
            <LogOut size={18} />
            <span className={styles.logoutText}>Salir</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

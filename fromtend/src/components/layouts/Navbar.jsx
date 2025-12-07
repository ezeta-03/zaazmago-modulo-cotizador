import React from 'react';
import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from '../../styles/Navbar.module.scss';

export const Navbar = ({ onMenuClick, onLogout }) => {
  const { user } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContent}>

        {/* Left */}
        <div className={styles.navbarLeft}>
          <button className={styles.menuToggle} onClick={onMenuClick}>
            <Menu size={22} />
          </button>
          <h1 className={styles.navbarTitle}>Sistema de Cotización</h1>
        </div>

        {/* Right */}
        <div className={styles.navbarRight}>
          <div className={styles.userInfo}>
            <p className={styles.userName}>{user?.nombre}</p>
            <p className={styles.userRole}>{user?.rol}</p>
          </div>

          <button className={styles.logoutBtn} onClick={onLogout}>
            <LogOut size={18} />
            <span>Salir</span>
          </button>
        </div>

      </div>
    </nav>
  );
};

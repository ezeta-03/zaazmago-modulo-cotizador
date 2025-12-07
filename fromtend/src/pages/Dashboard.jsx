import React from 'react';
import { FileText, TrendingUp, Package, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/Dashboard.module.scss';

export const DashboardPage = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Cotizaciones', value: '24', color: 'blue', icon: FileText },
    { label: 'Aprobadas', value: '18', color: 'green', icon: TrendingUp },
    { label: 'En proceso', value: '6', color: 'yellow', icon: Package },
    { label: 'Total S/', value: '25,400', color: 'indigo', icon: ShoppingCart },
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>

      <div className={styles.statsGrid}>
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                <Icon size={24} />
              </div>
              <p className={styles.statLabel}>{stat.label}</p>
              <p className={styles.statValue}>{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.welcomeCard}>
          <h2 className={styles.subtitle}>¡Bienvenido, {user?.nombre}!</h2>
          <p className={styles.text}>
            Este es tu dashboard personalizado. Desde aquí podrás gestionar todas tus cotizaciones,
            clientes, proveedores y productos.
          </p>
          <div className={styles.buttonGroup}>
            <button className={styles.primaryBtn}>Nueva Cotización</button>
            <button className={styles.secondaryBtn}>Ver Todas</button>
          </div>
        </div>

        <div className={styles.activityCard}>
          <h3 className={styles.subtitle}>Actividad Reciente</h3>
          <div className={styles.activityList}>
            {[
              { accion: 'Cotización COT-0024 aprobada', tiempo: 'Hace 2 horas' },
              { accion: 'Nuevo cliente registrado', tiempo: 'Hace 5 horas' },
              { accion: 'Cotización COT-0023 enviada', tiempo: 'Ayer' },
            ].map((item, i) => (
              <div key={i} className={styles.activityItem}>
                <span className={styles.activityAction}>{item.accion}</span>
                <span className={styles.activityTime}>{item.tiempo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

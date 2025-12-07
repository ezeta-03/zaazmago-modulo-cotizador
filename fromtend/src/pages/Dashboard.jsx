import React from 'react';
import { FileText, TrendingUp, Package, DollarSign, Plus, Eye } from 'lucide-react';
import styles from '../styles/Dashboard.module.scss';

const Dashboard = ({ onNavigate }) => {
  const stats = [
    { label: 'Cotizaciones', value: '24', icon: FileText, color: 'blue', change: '+12%' },
    { label: 'Aprobadas', value: '18', icon: TrendingUp, color: 'green', change: '+8%' },
    { label: 'En proceso', value: '6', icon: Package, color: 'yellow', change: '+3%' },
    { label: 'Total S/', value: '25,400', icon: DollarSign, color: 'indigo', change: '+15%' },
  ];

  const recentCotizaciones = [
    { id: 1, numero: 'COT-0024', cliente: 'Empresa ABC', proyecto: 'Campaña Digital', total: 5500, estado: 'aprobada', fecha: '2024-12-05' },
    { id: 2, numero: 'COT-0023', cliente: 'Corporación XYZ', proyecto: 'Branding', total: 12800, estado: 'enviada', fecha: '2024-12-04' },
    { id: 3, numero: 'COT-0022', cliente: 'Negocio 123', proyecto: 'Evento Lanzamiento', total: 8950, estado: 'aprobada', fecha: '2024-12-03' },
  ];

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(amount);

  const getEstadoBadgeClass = (estado) => {
    const clases = {
      aprobada: styles.badgeSuccess,
      enviada: styles.badgeInfo,
      borrador: styles.badgeDefault,
      rechazada: styles.badgeDanger,
    };
    return clases[estado] || styles.badgeDefault;
  };

  return (
    <div className={styles.dashboardPage}>
      {/* HEADER */}
      <div className={styles.dashboardHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>Bienvenido al sistema de cotización</p>
        </div>

        <button className={styles.btnPrimary} onClick={() => onNavigate('cotizacion-nueva')}>
          <Plus size={20} />
          Nueva Cotización
        </button>
      </div>

      {/* STAT CARDS */}
      <div className={styles.statsGrid}>
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`${styles.statCard} ${styles[`statCard_${stat.color}`]}`}>
              <div className={styles.statIcon}>
                <Icon size={24} />
              </div>
              <div className={styles.statContent}>
                <p className={styles.statLabel}>{stat.label}</p>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statChange}>{stat.change} este mes</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* MAIN GRID */}
      <div className={styles.dashboardGrid}>

        {/* ACCIONES RÁPIDAS */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Acciones Rápidas</h2>
          </div>

          <div className={styles.quickActions}>
            <button className={styles.quickActionBtn} onClick={() => onNavigate('cotizacion-nueva')}>
              <div className={`${styles.quickActionIcon} ${styles.primary}`}>
                <Plus size={24} />
              </div>
              <div className={styles.quickActionContent}>
                <h3>Nueva Cotización</h3>
                <p>Crear cotización rápida</p>
              </div>
            </button>

            <button className={styles.quickActionBtn} onClick={() => onNavigate('cotizaciones')}>
              <div className={`${styles.quickActionIcon} ${styles.info}`}>
                <Eye size={24} />
              </div>
              <div className={styles.quickActionContent}>
                <h3>Ver Cotizaciones</h3>
                <p>Revisar todas las cotizaciones</p>
              </div>
            </button>

            <button className={styles.quickActionBtn} onClick={() => onNavigate('clientes')}>
              <div className={`${styles.quickActionIcon} ${styles.success}`}>
                <FileText size={24} />
              </div>
              <div className={styles.quickActionContent}>
                <h3>Gestionar Clientes</h3>
                <p>Ver y editar clientes</p>
              </div>
            </button>
          </div>
        </div>

        {/* COTIZACIONES RECIENTES */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Cotizaciones Recientes</h2>
            <button
              className={styles.btnGhost}
              onClick={() => onNavigate('cotizaciones')}
            >
              Ver todas
            </button>
          </div>

          <div className={styles.recentList}>
            {recentCotizaciones.map((cot) => (
              <div key={cot.id} className={styles.recentItem}>
                <div className={styles.recentItemMain}>
                  <div>
                    <h4 className={styles.recentItemTitle}>{cot.numero}</h4>
                    <p className={styles.recentItemSubtitle}>{cot.proyecto}</p>
                    <p className={styles.recentItemMeta}>{cot.cliente}</p>
                  </div>

                  <div className={styles.recentItemRight}>
                    <p className={styles.recentItemAmount}>{formatCurrency(cot.total)}</p>

                    <span className={getEstadoBadgeClass(cot.estado)}>
                      {cot.estado}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;

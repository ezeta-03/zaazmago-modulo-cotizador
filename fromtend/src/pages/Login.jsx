import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import styles from '../styles/Login.module.scss';

export const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onLogin(email, password);
    } catch (err) {
      setError('Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const fillDemo = () => {
    setEmail('admin@cotizador.com');
    setPassword('admin123');
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <div className={styles.loginIcon}>
              <Lock size={32} />
            </div>

            <h1 className={styles.loginTitle}>Sistema de Cotización</h1>
            <p className={styles.loginSubtitle}>
              Ingresa tus credenciales para continuar
            </p>
          </div>

          {error && <div className={styles.alertError}>{error}</div>}

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input
                type="email"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                className={styles.formInput}
                placeholder="usuario@ejemplo.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Contraseña</label>
              <input
                type="password"
                value={password}
                required
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className={styles.formInput}
                placeholder="••••••••"
              />
            </div>

            <button type="submit" disabled={loading} className={styles.btnPrimary}>
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className={styles.loginDemo}>
            <p className={styles.demoLabel}>Credenciales de demo:</p>
            <button onClick={fillDemo} className={styles.demoButton}>
              📧 admin@cotizador.com / 🔑 admin123
            </button>
          </div>
        </div>

        <p className={styles.loginFooter}>
          Sistema de Cotización v1.0 © 2024
        </p>
      </div>
    </div>
  );
};

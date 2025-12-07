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
        try { await onLogin(email, password); }
        catch { setError('Credenciales inválidas'); }
        finally { setLoading(false); }
    };

    const fillDemo = () => { setEmail('admin@cotizador.com'); setPassword('admin123'); };

    return (
        <div className={styles.loginPage}>
            <div className={styles.loginContainer}>
                <div className={styles.card}>
                    <div className={styles.header}>
                        <div className={styles.iconWrapper}>
                            <Lock size={32} />
                        </div>
                        <h1 className={styles.title}>Sistema de Cotización</h1>
                        <p className={styles.subtitle}>Ingresa tus credenciales para continuar</p>
                    </div>

                    {error && <div className={styles.error}>{error}</div>}

                    <div className={styles.inputs}>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="usuario@ejemplo.com"
                            className={styles.inputField}
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className={styles.inputField}
                        />
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className={styles.btnSubmit}
                        >
                            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                        </button>
                    </div>

                    <div className={styles.demoCredentials}>
                        <p>Credenciales de demo:</p>
                        <button onClick={fillDemo} className={styles.btnDemo}>
                            📧 admin@cotizador.com / 🔑 admin123
                        </button>
                    </div>
                </div>

                <p className={styles.footer}>Sistema de Cotización v1.0 © 2024</p>
            </div>
        </div>
    );

};

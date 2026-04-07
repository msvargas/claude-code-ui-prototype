import { useState } from 'react';
import { LuCheck, LuUsers, LuUser, LuEye, LuEyeOff } from 'react-icons/lu';
import { useSgiAuth } from '~/context/sgi-auth-context';
import { Input } from '~/components/sgi/input/Input';
import { Button } from '~/components/sgi/button/Button';
import logoSrc from '~/assets/logo-lacaja-ai.png';
import styles from './_desktop._index.module.scss';

type Role = 'admin' | 'member';

export function meta() {
  return [
    { title: 'LaCaja AI — Iniciar sesion' },
    { name: 'description', content: 'Sistema de Gestion Integral para negocios colombianos' },
  ];
}

function LoginForm() {
  const { login } = useSgiAuth();
  const [selectedRole, setSelectedRole] = useState<Role>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    login(selectedRole);
  };

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div data-sgi className={styles.loginScreen}>
      {/* Left panel */}
      <div className={styles.leftPanel}>
        <div className={styles.logoBlock}>
          <div className={styles.logoMark} aria-hidden="true">
            <img src={logoSrc} alt="" className={styles.logoImage} />
          </div>
          <span className={styles.logoName}>LaCaja AI</span>
          <span className={styles.logoTagline}>Sistema de Gestion Integral</span>
        </div>

        <p className={styles.heroText}>Tu negocio bajo control.</p>

        <ul className={styles.featureList}>
          <li className={styles.featureItem}>
            <LuCheck className={styles.featureIcon} aria-hidden="true" />
            <span>Inventario en tiempo real</span>
          </li>
          <li className={styles.featureItem}>
            <LuCheck className={styles.featureIcon} aria-hidden="true" />
            <span>Facturacion No POS</span>
          </li>
          <li className={styles.featureItem}>
            <LuCheck className={styles.featureIcon} aria-hidden="true" />
            <span>Reportes de rentabilidad</span>
          </li>
        </ul>
      </div>

      {/* Right panel */}
      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h1 className={styles.formTitle}>Iniciar sesion</h1>
            <p className={styles.formSubtitle}>Selecciona tu perfil y accede al sistema</p>
          </div>

          {/* Role selector */}
          <div className={styles.roleGrid} role="group" aria-label="Seleccionar perfil">
            <button
              type="button"
              className={`${styles.roleCard} ${selectedRole === 'admin' ? styles.roleCardActive : ''}`}
              onClick={() => setSelectedRole('admin')}
              aria-pressed={selectedRole === 'admin'}
            >
              <LuUsers className={styles.roleIcon} aria-hidden="true" />
              <span className={styles.roleLabel}>Administrador</span>
              <span className={styles.roleDesc}>Acceso total</span>
            </button>

            <button
              type="button"
              className={`${styles.roleCard} ${selectedRole === 'member' ? styles.roleCardActive : ''}`}
              onClick={() => setSelectedRole('member')}
              aria-pressed={selectedRole === 'member'}
            >
              <LuUser className={styles.roleIcon} aria-hidden="true" />
              <span className={styles.roleLabel}>Auxiliar</span>
              <span className={styles.roleDesc}>Operativo de farmacia</span>
            </button>
          </div>

          {/* Form fields */}
          <div className={styles.fieldGroup}>
            <Input
              id="login-email"
              label="Correo electronico"
              type="email"
              placeholder="admin@farmaanita.com"
              value={email}
              onChange={setEmail}
            />

            <div className={styles.passwordWrapper}>
              <Input
                id="login-password"
                label="Contrasena"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={setPassword}
                className={styles.passwordInput}
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={togglePassword}
                aria-label={showPassword ? 'Ocultar contrasena' : 'Mostrar contrasena'}
              >
                {showPassword
                  ? <LuEyeOff aria-hidden="true" />
                  : <LuEye aria-hidden="true" />
                }
              </button>
            </div>
          </div>

          <Button
            variant="primary"
            onClick={handleLogin}
            ariaLabel="Ingresar al sistema"
          >
            Ingresar
          </Button>

          <p className={styles.formFooter}>
            Nada se pierde. Todo se controla.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <LoginForm />;
}

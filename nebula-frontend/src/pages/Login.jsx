import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import './Login.css';

const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  top:  `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 2.5 + 0.5,
  delay: `${Math.random() * 4}s`,
  duration: `${Math.random() * 3 + 2}s`,
}));

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm]   = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('nebula_auth')) navigate('/dashboard');
  }, [navigate]);

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Completa todos los campos.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    if (form.email === 'admin@smartlogix.cl' && form.password === 'nebula2024') {
      localStorage.setItem('nebula_auth', JSON.stringify({
        email: form.email,
        role: 'Administrador',
        company: 'SmartLogix',
        domain: 'smartlogix.cl',
        plan: 'Empresarial',
        since: '2024-01',
      }));
      navigate('/dashboard');
    } else {
      setError('Credenciales incorrectas. Intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="nebula-bg" />

      <div className="stars-layer" aria-hidden="true">
        {STARS.map(s => (
          <span
            key={s.id}
            className="star"
            style={{
              top: s.top, left: s.left,
              width: s.size, height: s.size,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      <div className="login-card animate-fadeIn">
        <div className="login-logo-wrap">
          <span className="login-logo-icon">◬</span>
          <span className="login-logo-title">NEBULA</span>
          <span className="login-logo-sub">PLATAFORMA DE GESTIÓN LOGÍSTICA</span>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <Input
            label="Correo electrónico"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="admin@smartlogix.cl"
            fullWidth
          />
          <Input
            label="Contraseña"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            fullWidth
          />
          {error && <p className="login-error">{error}</p>}
          <div className="login-divider" />
          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Accediendo...' : 'Iniciar sesión'}
          </Button>
        </form>

        <p className="login-hint">Accede con las credenciales proporcionadas por tu organización</p>
      </div>
    </div>
  );
}

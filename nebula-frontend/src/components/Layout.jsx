import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../config/AppContext.jsx';
import Badge from './common/Badge.jsx';
import './Layout.css';

function UserProfile() {
  const raw  = localStorage.getItem('nebula_auth');
  const user = raw ? JSON.parse(raw) : {};
  const initials = (user.company || 'N').slice(0, 2).toUpperCase();

  return (
    <div className="user-profile">
      <div className="user-chip">
        <span className="user-avatar">{initials}</span>
        <div className="user-chip-info">
          <span className="user-company">{user.company || 'Empresa'}</span>
          <span className="user-role">{user.role || 'Usuario'}</span>
        </div>
        <span className="user-caret">▾</span>
      </div>

      <div className="user-dropdown">
        <div className="user-dropdown-header">
          <span className="user-avatar user-avatar--lg">{initials}</span>
          <div>
            <div className="user-dropdown-company">{user.company}</div>
            <div className="user-dropdown-email">{user.email}</div>
          </div>
        </div>
        <div className="user-dropdown-divider" />
        <div className="user-dropdown-rows">
          <div className="user-dropdown-row">
            <span className="udr-label">Dominio</span>
            <span className="udr-val">{user.domain}</span>
          </div>
          <div className="user-dropdown-row">
            <span className="udr-label">Plan</span>
            <span className="udr-val udr-val--plan">{user.plan}</span>
          </div>
          <div className="user-dropdown-row">
            <span className="udr-label">Rol</span>
            <span className="udr-val">{user.role}</span>
          </div>
          <div className="user-dropdown-row">
            <span className="udr-label">Cliente desde</span>
            <span className="udr-val">{user.since}</span>
          </div>
        </div>
        <div className="user-dropdown-divider" />
        <div className="user-dropdown-readonly">
          ⊘ Datos corporativos — solo lectura
        </div>
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  const location  = useLocation();
  const navigate  = useNavigate();
  const { productos, pedidos, notifications, backendVivo } = useApp();

  const countCriticos  = productos.filter(p => p.estado === 'CRÍTICO').length;
  const countPendientes = pedidos.filter(p => p.estado === 'PENDIENTE').length;
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('nebula_auth');
    navigate('/');
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="navbar-logo">◬</span>
          <span className="navbar-title">NEBULA</span>
          <span className={`bff-status ${backendVivo ? 'bff-status--up' : 'bff-status--down'}`}>
            <span className="bff-dot" />
            BFF {backendVivo ? 'ONLINE' : 'LOCAL'}
          </span>
        </div>

        <div className="navbar-menu">
          <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard') ? 'navbar-link--active' : ''}`}>
            <span className="navbar-icon">◎</span>
            Dashboard
          </Link>
          <Link to="/inventario" className={`navbar-link ${isActive('/inventario') ? 'navbar-link--active' : ''}`}>
            <span className="navbar-icon">⬢</span>
            Inventario
            {countCriticos > 0 && <Badge variant="danger" size="sm">{countCriticos}</Badge>}
          </Link>
          <Link to="/pedidos" className={`navbar-link ${isActive('/pedidos') ? 'navbar-link--active' : ''}`}>
            <span className="navbar-icon">⧗</span>
            Pedidos
            {countPendientes > 0 && <Badge variant="warning" size="sm">{countPendientes}</Badge>}
          </Link>
        </div>

        <UserProfile />

        <button className="navbar-logout" onClick={handleLogout}>
          <span className="navbar-icon">⏻</span>
          Salir
        </button>
      </nav>

      <main className="layout-content">{children}</main>

      <div className="notifications-container">
        {notifications.map(n => (
          <div key={n.id} className={`notification notification--${n.severity}`}>
            <div className="notification-title">{n.title}</div>
            <div className="notification-message">{n.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

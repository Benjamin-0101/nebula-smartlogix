import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../config/AppContext.jsx';
import Badge from '../components/common/Badge.jsx';
import './Dashboard.css';

function KpiCard({ label, value, foot, icon, variant }) {
  return (
    <div className={`kpi-card kpi-card--${variant}`}>
      <div className="kpi-header">
        <span className="kpi-label">{label}</span>
        <span className={`kpi-icon kpi-icon--${variant}`}>{icon}</span>
      </div>
      <div className={`kpi-value kpi-value--${variant}`}>{value}</div>
      <div className="kpi-foot">{foot}</div>
    </div>
  );
}

function LogLine({ log }) {
  const ts = new Date(log.timestamp).toLocaleTimeString('es-CL', { hour12: false });
  return (
    <div className="log-line">
      <span className="log-ts">{ts}</span>
      <span className={`log-type log-type--${log.type}`}>[{log.type}]</span>
      <span className="log-msg">{log.message}</span>
    </div>
  );
}

function WelcomeBanner({ user, backendVivo }) {
  const hora  = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
  const fecha  = new Date().toLocaleDateString('es-CL', { weekday:'long', day:'numeric', month:'long', year:'numeric' });

  return (
    <div className="welcome-banner">
      <div className="welcome-left">
        <div className="welcome-company">
          <span className="welcome-company-dot" />
          {user.company || 'Empresa'}
        </div>
        <div className="welcome-greeting">
          {saludo}, <strong>{user.email?.split('@')[0] || 'usuario'}</strong>
        </div>
        <div className="welcome-date">{fecha}</div>
      </div>
      <div className="welcome-right">
        <span className="welcome-badge">◈ {user.plan || 'Plan'}</span>
        <span className="welcome-badge welcome-badge--domain">⌘ {user.domain || ''}</span>
        <span className={`welcome-badge ${backendVivo ? 'welcome-badge--online' : 'welcome-badge--offline'}`}>
          {backendVivo ? '● BFF ONLINE' : '○ BFF LOCAL'}
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate   = useNavigate();
  const { productos, pedidos, logs, backendVivo } = useApp();
  const termRef    = useRef(null);
  const raw  = localStorage.getItem('nebula_auth');
  const user = raw ? JSON.parse(raw) : {};

  useEffect(() => {
    if (!localStorage.getItem('nebula_auth')) navigate('/');
  }, [navigate]);

  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [logs]);

  const criticos   = productos.filter(p => p.estado === 'CRÍTICO');
  const pendientes = pedidos.filter(p => p.estado === 'PENDIENTE');
  const sla        = pedidos.length
    ? Math.round((pedidos.filter(p => p.estado === 'ENVIADO').length / pedidos.length) * 100)
    : 0;
  const balance    = productos.reduce((acc, p) => acc + p.precio * p.stock, 0);
  const recentOrders = [...pedidos].reverse().slice(0, 4);

  const estadoBadge = { PENDIENTE: 'warning', PROCESANDO: 'info', ENVIADO: 'success', CANCELADO: 'danger' };

  return (
    <div className="dashboard animate-fadeIn">

      <WelcomeBanner user={user} backendVivo={backendVivo} />

      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-sub">Resumen operacional de SmartLogix</p>
        </div>
        <div className="dashboard-live">
          <span className="live-dot" />
          TIEMPO REAL
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard label="SLA Cumplido"     value={`${sla}%`}         foot={`${pedidos.filter(p=>p.estado==='ENVIADO').length} / ${pedidos.length} pedidos`} icon="◎" variant="success" />
        <KpiCard label="Pedidos Pendientes" value={pendientes.length} foot="requieren atención"   icon="⧗" variant="warning" />
        <KpiCard label="SKUs Críticos"    value={criticos.length}   foot="stock bajo mínimo"     icon="⬢" variant="danger"  />
        <KpiCard label="Valor Inventario" value={`$${(balance/1000).toFixed(0)}K`} foot="en stock activo" icon="◈" variant="info"    />
      </div>

      <div className="dashboard-body">
        {/* Alertas de inventario */}
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">⚠ SKUs en Estado Crítico</span>
            <span className="panel-count">{criticos.length} productos</span>
          </div>
          <div className="panel-body">
            {criticos.length === 0 ? (
              <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>Sin alertas activas</span>
            ) : criticos.map(p => (
              <div key={p.id} className="alert-row">
                <div>
                  <div className="alert-sku">{p.sku}</div>
                  <div className="alert-name">{p.nombre}</div>
                </div>
                <div className="alert-stock">{p.stock} / {p.stockMinimo}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Pedidos recientes */}
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">⧗ Pedidos Recientes</span>
            <span className="panel-count">{pedidos.length} en total</span>
          </div>
          <div className="panel-body">
            {recentOrders.map(o => (
              <div key={o.id} className="pedido-row">
                <div>
                  <div className="pedido-num">{o.numeroOrden}</div>
                  <div className="pedido-cli">{o.cliente}</div>
                  <div className="pedido-meta">{o.productos.length} ítem(s) · ${o.total.toFixed(0)}</div>
                </div>
                <Badge variant={estadoBadge[o.estado] ?? 'neutral'} size="sm">{o.estado}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal BFF */}
      <div className="terminal">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span className="terminal-dot terminal-dot--red" />
            <span className="terminal-dot terminal-dot--yellow" />
            <span className="terminal-dot terminal-dot--green" />
          </div>
          <span className="terminal-label">Terminal de Eventos — BFF API Gateway · nebula-bff:8080</span>
          <span className="terminal-badge">● LIVE</span>
        </div>
        <div className="terminal-body" ref={termRef}>
          {logs.length === 0 ? (
            <span className="terminal-empty">Esperando eventos del sistema...</span>
          ) : (
            [...logs].reverse().map(l => <LogLine key={l.id} log={l} />)
          )}
        </div>
      </div>

    </div>
  );
}

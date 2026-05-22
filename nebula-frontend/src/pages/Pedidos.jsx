import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../config/AppContext.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Modal from '../components/common/Modal.jsx';
import './Pedidos.css';

const FLUJO = { PENDIENTE: 'PROCESANDO', PROCESANDO: 'ENVIADO' };
const FLUJO_LABEL = { PENDIENTE: 'Procesar', PROCESANDO: 'Marcar Enviado' };
const ESTADO_BADGE = { PENDIENTE: 'warning', PROCESANDO: 'info', ENVIADO: 'success', CANCELADO: 'danger' };
const FILTROS = ['TODOS', 'PENDIENTE', 'PROCESANDO', 'ENVIADO'];

function PedidoCard({ pedido, onAvanzar, onCancelar }) {
  const [saving, setSaving] = useState(false);
  const siguiente = FLUJO[pedido.estado];

  const avanzar = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    onAvanzar(pedido.id, siguiente);
    setSaving(false);
  };

  return (
    <div className={`ped-card ped-card--${pedido.estado}`}>
      <div className="ped-card-header">
        <div>
          <div className="ped-order-num">{pedido.numeroOrden}</div>
          <div className="ped-cliente">{pedido.cliente}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--spacing-xs)' }}>
          <Badge variant={ESTADO_BADGE[pedido.estado]} size="sm">{pedido.estado}</Badge>
          <span className={`ped-prioridad ped-prioridad--${pedido.prioridad}`}>{pedido.prioridad}</span>
        </div>
      </div>

      <div className="ped-card-body">
        <div className="ped-items-title">Productos ({pedido.productos.length})</div>
        {pedido.productos.map((item, i) => (
          <div key={i} className="ped-item">
            <span><span className="ped-item-sku">{item.sku}</span> · {item.nombre}</span>
            <span>×{item.cantidad}</span>
          </div>
        ))}
      </div>

      <div className="ped-card-footer">
        <div>
          <div className="ped-total-label">Total</div>
          <div className="ped-total">${pedido.total.toFixed(2)}</div>
        </div>
        <div className="ped-actions">
          {pedido.estado !== 'ENVIADO' && pedido.estado !== 'CANCELADO' && (
            <>
              <Button variant="secondary" size="sm" onClick={() => onCancelar(pedido.id)} disabled={saving}>
                Cancelar
              </Button>
              {siguiente && (
                <Button variant="primary" size="sm" onClick={avanzar} disabled={saving}>
                  {saving ? '...' : FLUJO_LABEL[pedido.estado]}
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const EMPTY_FORM = { cliente: '', total: '', prioridad: 'NORMAL', sku: '', nombreItem: '', cantidad: '1' };

export default function Pedidos() {
  const navigate = useNavigate();
  const { pedidos, cambiarEstadoPedido, agregarPedido } = useApp();

  const [filtro,     setFiltro]     = useState('TODOS');
  const [modalOpen,  setModalOpen]  = useState(false);
  const [form,       setForm]       = useState(EMPTY_FORM);
  const [items,      setItems]      = useState([]);
  const [saving,     setSaving]     = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('nebula_auth')) navigate('/');
  }, [navigate]);

  const lista = useMemo(() => {
    if (filtro === 'TODOS') return pedidos;
    return pedidos.filter(p => p.estado === filtro);
  }, [pedidos, filtro]);

  const conteo = (estado) => pedidos.filter(p => p.estado === estado).length;

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const addItem = () => {
    if (!form.sku || !form.nombreItem || !form.cantidad) return;
    setItems(prev => [...prev, {
      sku: form.sku.toUpperCase(),
      nombre: form.nombreItem,
      cantidad: parseInt(form.cantidad) || 1,
    }]);
    setForm(f => ({ ...f, sku: '', nombreItem: '', cantidad: '1' }));
  };

  const removeItem = (idx) => setItems(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = async () => {
    if (!form.cliente || items.length === 0) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    agregarPedido({
      cliente: form.cliente,
      productos: items,
      total: parseFloat(form.total) || items.length * 100,
      prioridad: form.prioridad,
    });
    setSaving(false);
    setModalOpen(false);
    setForm(EMPTY_FORM);
    setItems([]);
  };

  return (
    <div className="pedidos animate-fadeIn">

      {/* Header */}
      <div className="ped-header">
        <div>
          <h1 className="ped-title">Pedidos</h1>
          <p className="ped-sub">{pedidos.length} pedidos registrados</p>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>+ Nuevo Pedido</Button>
      </div>

      {/* Toolbar */}
      <div className="ped-toolbar">
        <div className="ped-filters">
          {FILTROS.map(f => {
            const count = f === 'TODOS' ? pedidos.length : conteo(f);
            const key = f.toLowerCase();
            return (
              <button
                key={f}
                className={`ped-filter ped-filter--${key} ${filtro === f ? 'ped-filter--active' : ''}`}
                onClick={() => setFiltro(f)}
              >
                {f} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      {lista.length === 0 ? (
        <div className="ped-empty">No hay pedidos con este filtro.</div>
      ) : (
        <div className="ped-grid">
          {lista.map(p => (
            <PedidoCard
              key={p.id}
              pedido={p}
              onAvanzar={cambiarEstadoPedido}
              onCancelar={(id) => cambiarEstadoPedido(id, 'CANCELADO')}
            />
          ))}
        </div>
      )}

      {/* Modal Nuevo Pedido */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo Pedido" size="lg">
        <div className="np-form">
          <span className="np-section-title">Información del cliente</span>
          <div className="np-row">
            <Input label="Cliente" name="cliente" value={form.cliente} onChange={handleChange} placeholder="Nombre o empresa" fullWidth />
            <div>
              <label className="input-label" style={{ display:'block', fontSize:'var(--font-size-xs)', fontWeight:700, color:'var(--color-text-secondary)', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'0.375rem' }}>
                Prioridad
              </label>
              <select
                name="prioridad"
                value={form.prioridad}
                onChange={handleChange}
                style={{ background:'var(--color-bg-elevated)', border:'1px solid var(--color-border-medium)', borderRadius:'var(--radius-sm)', padding:'0.625rem 0.875rem', color:'var(--color-text-primary)', fontSize:'var(--font-size-sm)', fontFamily:'var(--font-primary)', width:'100%' }}
              >
                <option value="NORMAL">NORMAL</option>
                <option value="ALTA">ALTA</option>
                <option value="BAJA">BAJA</option>
              </select>
            </div>
          </div>
          <Input label="Total ($)" type="number" name="total" value={form.total} onChange={handleChange} placeholder="0.00" fullWidth />

          <span className="np-section-title">Agregar productos</span>
          <div className="np-row">
            <Input label="SKU" name="sku" value={form.sku} onChange={handleChange} placeholder="ej. LAP-001" fullWidth />
            <Input label="Nombre" name="nombreItem" value={form.nombreItem} onChange={handleChange} placeholder="Descripción del ítem" fullWidth />
          </div>
          <div style={{ display:'flex', gap:'var(--spacing-md)', alignItems:'flex-end' }}>
            <div style={{ flex:1 }}>
              <Input label="Cantidad" type="number" name="cantidad" value={form.cantidad} onChange={handleChange} min="1" fullWidth />
            </div>
            <Button variant="secondary" onClick={addItem} style={{ marginBottom: '0' }}>Agregar ítem</Button>
          </div>

          {items.length > 0 && (
            <div style={{ display:'flex', flexDirection:'column', gap:'var(--spacing-xs)' }}>
              {items.map((item, i) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'var(--spacing-xs) var(--spacing-sm)', background:'var(--color-bg-elevated)', border:'1px solid var(--color-border-subtle)', borderRadius:'var(--radius-sm)', fontSize:'var(--font-size-sm)' }}>
                  <span><span style={{ fontFamily:'var(--font-mono)', color:'var(--color-info)' }}>{item.sku}</span> · {item.nombre} ×{item.cantidad}</span>
                  <button onClick={() => removeItem(i)} style={{ background:'transparent', color:'var(--color-text-muted)', border:'none', cursor:'pointer', fontSize:'var(--font-size-sm)' }}>✕</button>
                </div>
              ))}
            </div>
          )}

          <div className="np-actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button variant="primary" onClick={handleSubmit} disabled={saving || !form.cliente || items.length === 0}>
              {saving ? 'Guardando...' : 'Crear Pedido'}
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}

import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../config/AppContext.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Modal from '../components/common/Modal.jsx';
import './Inventario.css';

function StockBar({ stock, minimo }) {
  const pct = Math.min((stock / (minimo * 2)) * 100, 100);
  const color = stock <= minimo ? 'danger' : stock <= minimo * 1.5 ? 'warning' : 'success';
  return (
    <div className="stock-bar-wrap">
      <div className="stock-bar-track">
        <div className={`stock-bar-fill stock-bar-fill--${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function Inventario() {
  const navigate = useNavigate();
  const { productos, actualizarStock } = useApp();

  const [filtro,   setFiltro]   = useState('TODOS');
  const [busqueda, setBusqueda] = useState('');
  const [selecto,  setSelecto]  = useState(null);
  const [nuevoStock, setNuevoStock] = useState('');
  const [saving,   setSaving]   = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('nebula_auth')) navigate('/');
  }, [navigate]);

  const criticos = productos.filter(p => p.estado === 'CRÍTICO').length;
  const normales = productos.filter(p => p.estado === 'NORMAL').length;

  const lista = useMemo(() => {
    let r = productos;
    if (filtro === 'CRÍTICO') r = r.filter(p => p.estado === 'CRÍTICO');
    if (filtro === 'NORMAL')  r = r.filter(p => p.estado === 'NORMAL');
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase();
      r = r.filter(p =>
        p.nombre.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.bodega || '').toLowerCase().includes(q)
      );
    }
    return r;
  }, [productos, filtro, busqueda]);

  const abrirReabast = (producto) => {
    setSelecto(producto);
    setNuevoStock('');
  };

  const confirmarReabast = async () => {
    const val = parseInt(nuevoStock);
    if (!nuevoStock || isNaN(val) || val < 0) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    actualizarStock(selecto.id, val);
    setSaving(false);
    setSelecto(null);
  };

  const estadoBadge = { 'CRÍTICO': 'danger', 'NORMAL': 'success' };

  return (
    <div className="inventario animate-fadeIn">

      {/* Header */}
      <div className="inv-header">
        <div>
          <h1 className="inv-title">Inventario</h1>
          <p className="inv-sub">{productos.length} productos registrados · Bodegas SmartLogix</p>
        </div>
      </div>

      {/* Stats */}
      <div className="inv-stats">
        <div className="inv-stat">
          <span className="inv-stat-val">{productos.length}</span>
          <span className="inv-stat-lbl">Total SKUs</span>
        </div>
        <div className="inv-stat">
          <span className={`inv-stat-val ${criticos > 0 ? 'inv-stat-val--danger' : ''}`}>{criticos}</span>
          <span className="inv-stat-lbl">Críticos</span>
        </div>
        <div className="inv-stat">
          <span className="inv-stat-val inv-stat-val--success">{normales}</span>
          <span className="inv-stat-lbl">Normales</span>
        </div>
        <div className="inv-stat">
          <span className="inv-stat-val">${productos.reduce((a, p) => a + p.precio * p.stock, 0).toFixed(0)}</span>
          <span className="inv-stat-lbl">Valor total</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="inv-toolbar">
        <div className="inv-filters">
          {['TODOS', 'CRÍTICO', 'NORMAL'].map(f => (
            <button
              key={f}
              className={`inv-filter ${f === 'CRÍTICO' ? 'inv-filter--critico' : ''} ${filtro === f ? 'inv-filter--active' : ''}`}
              onClick={() => setFiltro(f)}
            >
              {f}
              {f === 'CRÍTICO' && criticos > 0 && ` (${criticos})`}
            </button>
          ))}
        </div>
        <div className="inv-search-wrap">
          <Input
            placeholder="Buscar por nombre, SKU o bodega..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            fullWidth
          />
        </div>
      </div>

      {/* Tabla */}
      <div className="inv-table-wrap">
        <table className="inv-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Bodega</th>
              <th>Stock</th>
              <th>Nivel</th>
              <th>Precio</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {lista.length === 0 ? (
              <tr><td colSpan={9} style={{ textAlign: 'center', padding: 'var(--spacing-2xl)', color: 'var(--color-text-muted)' }}>Sin resultados</td></tr>
            ) : lista.map(p => {
              const esCritico = p.estado === 'CRÍTICO';
              return (
                <tr key={p.id} className={esCritico ? 'row--critico' : ''}>
                  <td><span className="cell-sku">{p.sku}</span></td>
                  <td><span className="cell-name">{p.nombre}</span></td>
                  <td>{p.categoria}</td>
                  <td>{p.bodega}</td>
                  <td>
                    <span className={`cell-num ${esCritico ? 'cell-num--danger' : 'cell-num--normal'}`}>
                      {p.stock}
                      <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}> / {p.stockMinimo}</span>
                    </span>
                  </td>
                  <td><StockBar stock={p.stock} minimo={p.stockMinimo} /></td>
                  <td className="cell-num">${p.precio.toFixed(2)}</td>
                  <td><Badge variant={estadoBadge[p.estado]} size="sm">{p.estado}</Badge></td>
                  <td>
                    <Button variant={esCritico ? 'primary' : 'secondary'} size="sm" onClick={() => abrirReabast(p)}>
                      Reabastecer
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal Reabastecer */}
      <Modal
        isOpen={!!selecto}
        onClose={() => setSelecto(null)}
        title={`Reabastecer — ${selecto?.sku}`}
        size="sm"
      >
        {selecto && (
          <>
            <div className="reabast-info">
              <div className="reabast-info-row">
                <span className="reabast-info-label">Producto</span>
                <span className="reabast-info-val">{selecto.nombre}</span>
              </div>
              <div className="reabast-info-row">
                <span className="reabast-info-label">Stock actual</span>
                <span className={`reabast-info-val ${selecto.estado === 'CRÍTICO' ? 'reabast-info-val--danger' : ''}`}>
                  {selecto.stock} unidades
                </span>
              </div>
              <div className="reabast-info-row">
                <span className="reabast-info-label">Stock mínimo</span>
                <span className="reabast-info-val">{selecto.stockMinimo} unidades</span>
              </div>
            </div>
            <Input
              label="Nuevo stock total"
              type="number"
              min="0"
              value={nuevoStock}
              onChange={e => setNuevoStock(e.target.value)}
              placeholder={`Mínimo recomendado: ${selecto.stockMinimo * 2}`}
              fullWidth
            />
            <div className="reabast-actions">
              <Button variant="secondary" onClick={() => setSelecto(null)}>Cancelar</Button>
              <Button variant="primary" onClick={confirmarReabast} disabled={saving || !nuevoStock}>
                {saving ? 'Guardando...' : 'Confirmar'}
              </Button>
            </div>
          </>
        )}
      </Modal>

    </div>
  );
}

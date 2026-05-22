import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useSystemObserver } from '../hooks/useSystemObserver.js';
import { productosApi, pedidosApi } from '../services/api.js';

const AppContext = createContext(undefined);

// Datos locales de respaldo si el backend no está disponible
const MOCK_PRODUCTOS = [
  { id: '1', sku: 'LAP-001', nombre: 'Laptop Gaming Corsair K95',  stock: 2,   stockMinimo: 10, bodega: 'Bodega A', precio: 1299.99, categoria: 'Computación',    estado: 'CRÍTICO', ultimaActualizacion: new Date().toISOString() },
  { id: '2', sku: 'TEC-003', nombre: 'Teclado Mecánico Razer',     stock: 8,   stockMinimo: 15, bodega: 'Bodega A', precio: 149.90,  categoria: 'Periféricos',    estado: 'CRÍTICO', ultimaActualizacion: new Date().toISOString() },
  { id: '3', sku: 'SSD-007', nombre: 'SSD NVMe Samsung 1TB',       stock: 3,   stockMinimo: 10, bodega: 'Bodega B', precio: 89.99,   categoria: 'Almacenamiento', estado: 'CRÍTICO', ultimaActualizacion: new Date().toISOString() },
  { id: '4', sku: 'MON-012', nombre: 'Monitor 4K Samsung 27"',     stock: 25,  stockMinimo: 5,  bodega: 'Bodega B', precio: 499.00,  categoria: 'Monitores',      estado: 'NORMAL',  ultimaActualizacion: new Date().toISOString() },
  { id: '5', sku: 'CAB-005', nombre: 'Cable USB-C Premium 2m',     stock: 150, stockMinimo: 20, bodega: 'Bodega C', precio: 12.50,   categoria: 'Accesorios',     estado: 'NORMAL',  ultimaActualizacion: new Date().toISOString() },
  { id: '6', sku: 'RAM-009', nombre: 'RAM DDR5 32GB Kingston',      stock: 45,  stockMinimo: 10, bodega: 'Bodega A', precio: 179.90,  categoria: 'Componentes',    estado: 'NORMAL',  ultimaActualizacion: new Date().toISOString() },
  { id: '7', sku: 'AUR-014', nombre: 'Auriculares Sony WH-1000',   stock: 18,  stockMinimo: 8,  bodega: 'Bodega C', precio: 279.00,  categoria: 'Audio',          estado: 'NORMAL',  ultimaActualizacion: new Date().toISOString() },
];

const MOCK_PEDIDOS = [
  { id: 'p1', numeroOrden: 'ORD-10000001', cliente: 'TechCorp Ltda',       productos: [{ sku: 'LAP-001', nombre: 'Laptop Gaming Corsair K95', cantidad: 2 }, { sku: 'RAM-009', nombre: 'RAM DDR5 32GB Kingston', cantidad: 4 }], total: 2759.78, estado: 'PENDIENTE',  prioridad: 'ALTA',   fechaCreacion: new Date().toISOString() },
  { id: 'p2', numeroOrden: 'ORD-10000002', cliente: 'Distribuidora Norte', productos: [{ sku: 'CAB-005', nombre: 'Cable USB-C Premium 2m', cantidad: 50 }, { sku: 'AUR-014', nombre: 'Auriculares Sony WH-1000', cantidad: 3 }], total: 1462.00, estado: 'PENDIENTE',  prioridad: 'NORMAL', fechaCreacion: new Date().toISOString() },
  { id: 'p3', numeroOrden: 'ORD-10000003', cliente: 'LogiMax SA',          productos: [{ sku: 'MON-012', nombre: 'Monitor 4K Samsung 27"', cantidad: 5 }, { sku: 'TEC-003', nombre: 'Teclado Mecánico Razer', cantidad: 5 }], total: 3244.50,  estado: 'PROCESANDO', prioridad: 'ALTA',   fechaCreacion: new Date().toISOString() },
  { id: 'p4', numeroOrden: 'ORD-10000004', cliente: 'Retailer Express',    productos: [{ sku: 'SSD-007', nombre: 'SSD NVMe Samsung 1TB', cantidad: 10 }], total: 899.90, estado: 'ENVIADO',    prioridad: 'NORMAL', fechaCreacion: new Date().toISOString() },
];

export const AppProvider = ({ children }) => {
  const [productos,    setProductos]    = useState([]);
  const [pedidos,      setPedidos]      = useState([]);
  const [backendVivo,  setBackendVivo]  = useState(false);
  const [cargando,     setCargando]     = useState(true);
  const { logs, notifications, addLog, notify, clearLogs } = useSystemObserver();

  // Carga inicial desde el backend (con fallback a datos mock)
  useEffect(() => {
    const cargar = async () => {
      try {
        const [rProd, rPed] = await Promise.all([
          productosApi.listar(),
          pedidosApi.listar(),
        ]);
        setProductos(rProd.data);
        setPedidos(rPed.data);
        setBackendVivo(true);
        addLog('SUCCESS', 'BFF conectado — GET /api/v1/productos y /api/v1/pedidos → 200 OK');
      } catch {
        setProductos(MOCK_PRODUCTOS);
        setPedidos(MOCK_PEDIDOS);
        setBackendVivo(false);
        addLog('WARNING', 'Backend no disponible — usando datos locales de demostración');
      } finally {
        setCargando(false);
      }
    };
    cargar();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const actualizarStock = useCallback(async (productId, newStock) => {
    const producto = productos.find(p => p.id === productId);
    if (!producto) return;

    const nuevoEstado = newStock <= producto.stockMinimo ? 'CRÍTICO' : 'NORMAL';
    const actualizado = { ...producto, stock: newStock, estado: nuevoEstado, ultimaActualizacion: new Date().toISOString() };

    // Optimistic update
    setProductos(prev => prev.map(p => p.id === productId ? actualizado : p));
    addLog('SUCCESS', `BFF-Inventory: PATCH /api/v1/productos/${producto.sku}/stock → ${producto.stock} → ${newStock} u.`);
    notify('success', 'Stock Actualizado', `${producto.nombre}: ${producto.stock} → ${newStock} unidades`);

    if (backendVivo) {
      try {
        const { data } = await productosApi.actualizarStock(producto.sku, newStock);
        setProductos(prev => prev.map(p => p.id === productId ? { ...data, id: productId } : p));
      } catch {
        addLog('ERROR', `BFF: Error actualizando stock de ${producto.sku}`);
      }
    }
  }, [productos, backendVivo, addLog, notify]);

  const cambiarEstadoPedido = useCallback(async (orderId, newState) => {
    const pedido = pedidos.find(o => o.id === orderId);
    if (!pedido) return;

    // Optimistic update
    setPedidos(prev => prev.map(o => o.id === orderId ? { ...o, estado: newState } : o));
    addLog('INFO', `BFF-Orders: PUT /api/v1/pedidos/${pedido.numeroOrden}/estado → ${pedido.estado} → ${newState}`);
    notify('info', 'Estado Actualizado', `${pedido.numeroOrden}: ${pedido.estado} → ${newState}`);

    if (backendVivo) {
      try {
        await pedidosApi.cambiarEstado(orderId, newState);
      } catch {
        addLog('ERROR', `BFF: Error actualizando estado de ${pedido.numeroOrden}`);
      }
    }
  }, [pedidos, backendVivo, addLog, notify]);

  const agregarPedido = useCallback(async (orderData) => {
    const numeroOrden = `ORD-${Date.now().toString().slice(-8)}`;
    const nuevo = {
      id:            crypto.randomUUID(),
      numeroOrden,
      cliente:       orderData.cliente,
      productos:     orderData.productos || [],
      total:         parseFloat(orderData.total) || 0,
      estado:        'PENDIENTE',
      prioridad:     orderData.prioridad || 'NORMAL',
      fechaCreacion: new Date().toISOString(),
    };

    setPedidos(prev => [nuevo, ...prev]);
    addLog('SUCCESS', `BFF-Orders: POST /api/v1/pedidos → 201 Created | ${numeroOrden}`);
    notify('success', 'Pedido Creado', `${numeroOrden} — $${nuevo.total.toFixed(2)}`);

    if (backendVivo) {
      try {
        const { data } = await pedidosApi.crear({
          cliente:   orderData.cliente,
          productos: orderData.productos,
          total:     parseFloat(orderData.total) || 0,
          prioridad: orderData.prioridad || 'NORMAL',
        });
        // Reemplaza el optimistic con el ID real del backend
        setPedidos(prev => prev.map(o => o.id === nuevo.id ? { ...data } : o));
      } catch {
        addLog('WARNING', `BFF: Pedido guardado localmente (backend no respondió)`);
      }
    }
    return nuevo;
  }, [backendVivo, addLog, notify]);

  return (
    <AppContext.Provider value={{
      productos, pedidos, logs, notifications, cargando, backendVivo,
      actualizarStock, cambiarEstadoPedido, agregarPedido, addLog, notify, clearLogs,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
};

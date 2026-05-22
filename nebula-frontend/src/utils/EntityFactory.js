/* Factory Method — centraliza creación y validación de entidades del dominio */

const EntityFactory = {
  createProduct({ id, sku, nombre, stock, stockMinimo = 10, bodega, precio, categoria = 'General' }) {
    const s = parseInt(stock);
    const sm = parseInt(stockMinimo);
    return {
      id: id ?? crypto.randomUUID(),
      sku: sku.toUpperCase(),
      nombre,
      stock: s,
      stockMinimo: sm,
      bodega,
      precio: parseFloat(precio),
      categoria,
      estado: s <= sm ? 'CRÍTICO' : 'NORMAL',
      ultimaActualizacion: new Date().toISOString(),
    };
  },

  createOrder({ id, cliente, productos, total, estado = 'PENDIENTE', prioridad = 'NORMAL' }) {
    const calculatedTotal = total ?? productos.reduce((sum, p) => sum + p.precio * p.cantidad, 0);
    return {
      id: id ?? crypto.randomUUID(),
      numeroOrden: `ORD-${Date.now().toString().slice(-8)}`,
      cliente,
      productos,
      total: parseFloat(calculatedTotal),
      estado,
      prioridad,
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString(),
    };
  },

  createLogEvent(type, message, metadata = {}) {
    return {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      type,
      message,
      metadata,
      formattedTime: new Date().toLocaleTimeString('es-CL', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      }),
    };
  },

  validateStockUpdate(currentStock, newStock) {
    if (newStock < 0) throw new Error('El stock no puede ser negativo');
    return { isValid: true, previousStock: currentStock, newStock: parseInt(newStock) };
  },

  calculateSLA(orders) {
    if (orders.length === 0) return 100;
    const onTime = orders.filter(o => o.estado === 'ENVIADO' || o.estado === 'PROCESANDO').length;
    return Math.round((onTime / orders.length) * 100);
  },
};

export default EntityFactory;

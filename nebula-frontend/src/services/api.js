import axios from 'axios';

const http = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
});

export const productosApi = {
  listar:          ()           => http.get('/productos'),
  obtener:         (sku)        => http.get(`/productos/${sku}`),
  actualizarStock: (sku, stock) => http.patch(`/productos/${sku}/stock`, { stock }),
  crear:           (data)       => http.post('/productos', data),
};

export const pedidosApi = {
  listar:        ()          => http.get('/pedidos'),
  obtener:       (id)        => http.get(`/pedidos/${id}`),
  crear:         (data)      => http.post('/pedidos', data),
  cambiarEstado: (id, estado) => http.put(`/pedidos/${id}/estado`, { estado }),
};

export const empresaApi = {
  info: () => http.get('/empresa'),
};

export default http;

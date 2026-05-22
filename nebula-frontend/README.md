# nebula-frontend

Componente frontend de Nebula para SmartLogix — DSY1106 Desarrollo Fullstack III.

## Stack
- React 19 + Vite
- React Router v6
- Axios
- CSS Variables (sin librerías de UI)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Acceder en `http://localhost:5173`

**Credenciales demo:**
- Correo: `admin@smartlogix.cl`
- Contraseña: `admin123`

## Producción

```bash
npm run build
```

## Variables de entorno

Crear `.env.local`:
```
VITE_BFF_URL=http://localhost:8080/api
```

Por defecto usa `MOCK_MODE=true` (sin necesidad de backend).

## Estructura

```
src/
├── f-componentes/      # Componentes UI
│   ├── f-comun/        # Reutilizables (Layout, Sidebar, EstadoBadge)
│   └── f-vistas/       # Páginas (Login, Dashboard, Inventario, Pedidos)
├── f-estilos/          # CSS global y por módulo
├── m-modelos/          # Tipos y constantes de dominio
├── s-servicios/        # Llamadas a API (inventarioService, pedidoService)
├── u-utils/            # Hooks personalizados y factories
└── c-config/           # Configuración de axios
```

## Patrones de diseño implementados

| Patrón | Dónde |
|---|---|
| Factory Method | `u-utils/fabricas.js` — ProductoFactory, PedidoFactory |
| Observer / Custom Hook | `u-utils/hooks.js` — useInventario, usePedidos |
| Container / Presenter | `InventarioContainer + InventarioVista`, `PedidosContainer + PedidosVista` |
| Repository (Service Layer) | `s-servicios/` — abstrae el origen de datos |

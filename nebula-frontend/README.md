# Nebula Frontend

Componente frontend de la plataforma **Nebula** para SmartLogix.  
Construido con **React 19 + Vite**, empaquetado como módulo NPM.

## Tecnologías
- React 19 + React Router v7
- Vite 8
- Axios (comunicación con el BFF)
- CSS Variables (design system propio)

## Patrones implementados
| Patrón | Archivo | Descripción |
|---|---|---|
| Factory Method | `src/utils/EntityFactory.js` | Crea Producto y Pedido con validación centralizada |
| Observer | `src/hooks/useSystemObserver.js` | Logs reactivos y notificaciones toast en tiempo real |
| Container/Presenter | `src/config/AppContext.jsx` | Separa lógica de estado de la capa de presentación |

## Requisitos
- Node.js 18+
- npm 9+

## Instalación
```bash
npm install
```

## Ejecución en desarrollo
```bash
npm run dev
```
Abre http://localhost:5173

**Credenciales de demo:**
- Correo: `admin@smartlogix.cl`
- Contraseña: `nebula2024`

## Build producción
```bash
npm run build
```

## Estructura
```
src/
├── components/common/   # Badge, Button, Input, Modal
├── config/              # AppContext (estado global)
├── hooks/               # useSystemObserver (Observer)
├── pages/               # Login, Dashboard, Inventario, Pedidos
├── services/            # api.js (axios → BFF :8080)
├── styles/              # variables.css, global.css
└── utils/               # EntityFactory (Factory Method)
```

## Deploy (Vercel)
El archivo `vercel.json` está preconfigurado. Conecta el repo en vercel.com y despliega directamente.

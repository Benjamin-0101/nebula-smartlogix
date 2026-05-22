import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './config/AppContext.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Inventario from './pages/Inventario.jsx';
import Pedidos from './pages/Pedidos.jsx';

function ProtectedLayout({ children }) {
  return localStorage.getItem('nebula_auth') ? (
    <Layout>{children}</Layout>
  ) : (
    <Navigate to="/" replace />
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard"  element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
          <Route path="/inventario" element={<ProtectedLayout><Inventario /></ProtectedLayout>} />
          <Route path="/pedidos"    element={<ProtectedLayout><Pedidos /></ProtectedLayout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

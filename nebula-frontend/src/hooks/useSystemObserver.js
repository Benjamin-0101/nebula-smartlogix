/* Observer Pattern — encapsula estado reactivo de logs y notificaciones */
import { useState, useCallback } from 'react';

export const useSystemObserver = () => {
  const [logs, setLogs]                   = useState([]);
  const [notifications, setNotifications] = useState([]);

  const addLog = useCallback((type, message, metadata = {}) => {
    const log = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      type,
      message,
      metadata,
      formattedTime: new Date().toLocaleTimeString('es-CL', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      }),
    };
    setLogs(prev => [log, ...prev].slice(0, 100));
  }, []);

  const notify = useCallback((severity, title, message) => {
    const n = { id: crypto.randomUUID(), severity, title, message, timestamp: Date.now() };
    setNotifications(prev => [...prev, n]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(x => x.id !== n.id));
    }, 5000);
  }, []);

  const clearLogs = useCallback(() => setLogs([]), []);

  return { logs, notifications, addLog, notify, clearLogs };
};

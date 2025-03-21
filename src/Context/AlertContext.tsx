import React, { createContext, useCallback, useContext, useState } from 'react';

type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface Alert {
  id: string;
  message: string;
  type: AlertType;
}

interface AlertContextProps {
  alerts: Alert[];
  showAlert: (alert: Omit<Alert, 'id'>) => void;
  clearAlert: (id: string) => void;
  clearAllAlerts: () => void;
}

const AlertContext = createContext<AlertContextProps | undefined>(undefined);

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const clearAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  }, []);

  const clearAllAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  const showAlert = useCallback((alert: Omit<Alert, 'id'>) => {
    const id = `${Date.now()}${Math.random()}`;

    setAlerts((prev) => [...prev, { ...alert, id }]);

    setTimeout(() => {
      clearAlert(id);
    }, 130000);
  }, [clearAlert]);

  return (
    <AlertContext.Provider value={{ alerts, showAlert, clearAlert, clearAllAlerts }}>
      {children}
    </AlertContext.Provider>
  );
};

export default AlertContext;

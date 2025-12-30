import React, { createContext, useContext, useCallback, useState, useEffect } from 'react';
import { TOAST_TYPES, TOAST_DURATION } from '../utils/constants';
import { generateId } from '../utils/formatUtils';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Remove toast after duration
  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        setToasts(prev => prev.slice(1));
      }, TOAST_DURATION);

      return () => clearTimeout(timer);
    }
  }, [toasts]);

  // Show toast
  const showToast = useCallback((message, type = TOAST_TYPES.INFO) => {
    const id = generateId();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  // Show specific toast types
  const success = useCallback((message) => showToast(message, TOAST_TYPES.SUCCESS), [showToast]);
  const error = useCallback((message) => showToast(message, TOAST_TYPES.ERROR), [showToast]);
  const info = useCallback((message) => showToast(message, TOAST_TYPES.INFO), [showToast]);
  const warning = useCallback((message) => showToast(message, TOAST_TYPES.WARNING), [showToast]);

  // Remove specific toast
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const value = {
    toasts,
    showToast,
    success,
    error,
    info,
    warning,
    removeToast,
  };

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

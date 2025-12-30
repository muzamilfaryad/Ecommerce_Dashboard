import React from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { useToast } from '../../context/ToastContext';
import { TOAST_TYPES } from '../../utils/constants';
import styles from './Toast.module.css';

const Toast = () => {
  const { toasts, removeToast } = useToast();

  const getIcon = (type) => {
    switch (type) {
      case TOAST_TYPES.SUCCESS:
        return <FaCheckCircle />;
      case TOAST_TYPES.ERROR:
        return <FaExclamationCircle />;
      case TOAST_TYPES.WARNING:
        return <FaExclamationTriangle />;
      case TOAST_TYPES.INFO:
      default:
        return <FaInfoCircle />;
    }
  };

  if (toasts.length === 0) return null;

  return (
    <div className={styles.toastContainer}>
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`${styles.toast} ${styles[toast.type]}`}
        >
          <div className={styles.iconWrapper}>
            {getIcon(toast.type)}
          </div>
          <div className={styles.message}>{toast.message}</div>
          <button 
            className={styles.closeButton}
            onClick={() => removeToast(toast.id)}
            aria-label="Close notification"
          >
            <FaTimes />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;

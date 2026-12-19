import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
  X,
  XCircle,
} from 'lucide-react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

const NotificationContext = createContext(null);
const EXIT_ANIMATION_MS = 180;
const DEFAULT_DURATIONS = {
  success: 5200,
  error: 7000,
  warning: 6500,
  info: 5200,
  loading: 0,
};
const NOTIFICATION_TYPES = new Set(Object.keys(DEFAULT_DURATIONS));
const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
  loading: Loader2,
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const sequence = useRef(0);
  const timers = useRef(new Map());
  const exitTimers = useRef(new Map());

  const dismiss = useCallback((id) => {
    const timer = timers.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }
    if (exitTimers.current.has(id)) return;

    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id ? { ...notification, dismissing: true } : notification,
      ),
    );
    const exitTimer = window.setTimeout(() => {
      setNotifications((current) =>
        current.filter((notification) => notification.id !== id),
      );
      exitTimers.current.delete(id);
    }, EXIT_ANIMATION_MS);
    exitTimers.current.set(id, exitTimer);
  }, []);

  const notify = useCallback(
    ({ type, message, duration }) => {
      if (!NOTIFICATION_TYPES.has(type)) {
        throw new Error(`Unsupported notification type: ${type}`);
      }
      if (typeof message !== 'string' || message.trim().length === 0) {
        throw new Error('Notifications require a non-empty message.');
      }

      const id = `qyn-toast-${++sequence.current}`;
      const notification = {
        id,
        type,
        message: message.trim(),
        dismissing: false,
      };
      setNotifications((current) => [...current, notification]);

      const timeout = duration ?? DEFAULT_DURATIONS[type];
      if (timeout > 0) {
        timers.current.set(
          id,
          window.setTimeout(() => {
            timers.current.delete(id);
            dismiss(id);
          }, timeout),
        );
      }
      return id;
    },
    [dismiss],
  );

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      exitTimers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  return (
    <NotificationContext.Provider value={{ notifications, notify, dismiss }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider.');
  }
  return context;
}

export function ToastViewport({ theme = 'light' }) {
  const { notifications, dismiss } = useNotifications();

  return (
    <div
      className="qyn-toast-viewport"
      data-theme={theme}
      aria-label="Notifications"
    >
      {notifications.map(({ id, type, message, dismissing }) => {
        const Icon = ICONS[type];
        return (
          <div
            key={id}
            className={`qyn-toast qyn-toast-${type}${dismissing ? ' is-dismissing' : ''}`}
            role={type === 'error' ? 'alert' : 'status'}
          >
            <span className="qyn-toast-icon" aria-hidden="true">
              <Icon
                size={19}
                className={type === 'loading' ? 'qyn-toast-spinner' : undefined}
              />
            </span>
            <p>{message}</p>
            <button
              type="button"
              className="qyn-toast-close"
              aria-label="Dismiss notification"
              onClick={() => dismiss(id)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

import {
  useEffect,
  useState,
  createContext,
  useContext,
  ReactNode,
  useCallback,
} from "react";
import { motion, AnimatePresence } from "framer-motion";

// ================================
// Types & Context (Giữ nguyên của bạn)
// ================================
type ToastType = "success" | "error" | "warning" | "info";

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextType {
  show: (message: string, type?: ToastType, duration?: number) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast phải dùng trong ToastProvider!");
  return ctx;
}

const toastStyles: Record<ToastType, { bg: string; icon: string }> = {
  success: { bg: "bg-green-500", icon: "✅" },
  error: { bg: "bg-red-500", icon: "❌" },
  warning: { bg: "bg-amber-500", icon: "⚠️" },
  info: { bg: "bg-blue-500", icon: "ℹ️" },
};

// ================================
// Single Toast component (Đã gỡ logic dư thừa)
// ================================
function ToastMessage({
  toast,
  onRemove,
}: {
  toast: ToastItem;
  onRemove: (id: string) => void;
}) {
  const { bg, icon } = toastStyles[toast.type];

  // Chỉ lo việc đếm ngược thời gian, animation để Framer lo
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration ?? 3000);
    return () => clearTimeout(timer);
  }, [toast, onRemove]);

  return (
    <motion.div
      layout // Giúp các Toast tự động trượt lên lấp chỗ trống khi có 1 cái biến mất
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg text-white text-sm font-medium ${bg}`}
      style={{ minWidth: 240, maxWidth: 320 }}
    >
      <span>{icon}</span>
      <span className="flex-1">{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        className="opacity-70 hover:opacity-100 transition-opacity"
      >
        ✕
      </button>
    </motion.div>
  );
}

// ================================
// Toast Provider
// ================================
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (message: string, type: ToastType = "info", duration = 3000) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, message, type, duration }]);
    },
    [],
  );

  const success = useCallback((msg: string) => show(msg, "success"), [show]);
  const error = useCallback((msg: string) => show(msg, "error"), [show]);
  const warning = useCallback((msg: string) => show(msg, "warning"), [show]);
  const info = useCallback((msg: string) => show(msg, "info"), [show]);

  return (
    <ToastContext.Provider value={{ show, success, error, warning, info }}>
      {children}

      <div
        className="fixed left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 items-center pointer-events-none"
        style={{
          bottom:
            "calc(var(--ejsc-safe-bottom, env(safe-area-inset-bottom, 0px)) + 16px)",
        }}
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            // Thêm pointer-events-auto vào từng toast để bắt click được nút ✕
            <div key={toast.id} className="pointer-events-auto">
              <ToastMessage toast={toast} onRemove={remove} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

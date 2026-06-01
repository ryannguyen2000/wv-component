import {
  ReactNode,
  useEffect,
  createContext,
  useContext,
} from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

// --- Context ---
interface DrawerContextType {
  onClose?: () => void;
}
const DrawerContext = createContext<DrawerContextType>({});
export const useDrawerContext = () => useContext(DrawerContext);

// --- Component Chính ---
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: "left" | "right";
  children: ReactNode;
}

export function Drawer({
  isOpen,
  onClose,
  position = "right",
  children,
}: DrawerProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (typeof document === "undefined") return null;

  const isRight = position === "right";

  return createPortal(
    <DrawerContext.Provider value={{ onClose }}>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[1000] flex">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "linear" }}
              className="absolute inset-0 bg-black/40"
              onClick={onClose}
            />

            {/* Panel - Đã đổi sang Tween để mượt như Native */}
            <motion.div
              initial={{ x: isRight ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRight ? "100%" : "-100%" }}
              transition={{
                type: "tween",
                duration: 0.35,
                ease: [0.32, 0.94, 0.6, 1],
              }}
              style={{ willChange: "transform" }}
              className={`absolute top-0 bottom-0 w-[80vw] max-w-sm bg-white shadow-2xl flex flex-col ${
                isRight ? "right-0" : "left-0"
              }`}
            >
              {children}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DrawerContext.Provider>,
    document.body,
  );
}

// --- Component Con ---
export function DrawerHeader({
  title,
  children,
  className = "",
}: {
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const { onClose } = useDrawerContext();
  return (
    <div
      className={`flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0 ${className}`}
    >
      {title && (
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
      )}
      {children}
      {!children && (
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export function DrawerBody({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex-1 overflow-y-auto overscroll-contain px-5 py-4 ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
}

export function DrawerFooter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`px-5 py-4 border-t border-gray-100 flex-shrink-0 ${className}`}
      style={{
        paddingBottom:
          "calc(var(--ejsc-safe-bottom, env(safe-area-inset-bottom, 0px)) + 16px)",
      }}
    >
      {children}
    </div>
  );
}

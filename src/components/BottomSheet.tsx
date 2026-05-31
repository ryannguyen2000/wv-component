import { ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useDragControls } from "framer-motion";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  snapPoints?: "half" | "full" | "auto";
}

const snapStyles: Record<string, string> = {
  half: "max-h-[50vh]",
  full: "max-h-[90vh]",
  auto: "max-h-[80vh]",
};

export function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
  snapPoints = "auto",
}: BottomSheetProps) {
  // Điều khiển vùng vuốt bằng Framer Motion
  const dragControls = useDragControls();

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 z-40 pointer-events-auto"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            // --- LOGIC VUỐT CỦA FRAMER MOTION ---
            drag="y"
            dragControls={dragControls}
            dragListener={false} // Tắt drag toàn sheet, chỉ bật ở handle
            dragConstraints={{ top: 0 }} // Không cho vuốt lên quá trần
            dragElastic={0.2} // Độ rít khi cố vuốt lên
            onDragEnd={(e, info) => {
              // Vuốt xuống nhanh hoặc dài hơn 100px thì đóng
              if (info.offset.y > 100 || info.velocity.y > 500) {
                onClose();
              }
            }}
            // ------------------------------------
            className={`fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl flex flex-col ${snapStyles[snapPoints]}`}
          >
            {/* Handle bar — chỉ vùng này mới swipe được */}
            <div
              onPointerDown={(e) => dragControls.start(e)} // Kích hoạt kéo ở đây
              className="flex justify-center pt-3 pb-2 flex-shrink-0 cursor-grab active:cursor-grabbing touch-none"
            >
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            {title && (
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 flex-shrink-0">
                <h3 className="text-base font-semibold text-gray-900">
                  {title}
                </h3>
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500 text-lg"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Content — scroll độc lập */}
            <div
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-4"
              style={{
                paddingBottom:
                  "calc(var(--ejsc-safe-bottom, env(safe-area-inset-bottom, 0px)) + 16px)",
              }}
            >
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}

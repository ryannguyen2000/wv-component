import { ReactNode, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  // Khóa cuộn trang khi mở
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isRight = position === "right";

  return (
    // AnimatePresence giữ component sống thêm một chút để chạy hiệu ứng Exit
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* 1. Lớp Overlay (Nền đen mờ) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />

          {/* 2. Panel Nội dung (Trượt ra mượt mà với hiệu ứng Spring) */}
          <motion.div
            initial={{ x: isRight ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRight ? "100%" : "-100%" }}
            transition={{
              type: "spring",
              damping: 25, // Độ hãm phanh (càng thấp càng nảy)
              stiffness: 250, // Độ căng của lò xo (càng cao chạy càng nhanh)
            }}
            className={`absolute top-0 bottom-0 w-[80vw] max-w-sm bg-white shadow-2xl flex flex-col ${
              isRight ? "right-0" : "left-0"
            }`}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

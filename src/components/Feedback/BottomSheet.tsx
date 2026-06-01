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
  const dragControls = useDragControls();

  // Khóa cuộn trang khi mở Sheet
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
          {/* Backdrop với hiệu ứng làm mờ nhẹ nhàng */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "linear" }}
            className="fixed inset-0 bg-black/40 z-40 pointer-events-auto backdrop-blur-[1px]"
            onClick={onClose}
          />

          {/* Sheet Container */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            // CHỈNH SỬA 1: Ép chạy bằng GPU chuyển động Tween mượt như iOS, bỏ Spring nặng nề
            transition={{
              type: "tween",
              ease: [0.32, 0.94, 0.6, 1],
              duration: 0.35,
            }}
            // LOGIC VUỐT TỐI ƯU
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0 }}
            dragElastic={0.15} // Giảm độ nảy quá đà khi cố kéo lên
            onDragEnd={(e, info) => {
              // Vuốt xuống nhanh (velocity) hoặc kéo dài quá 80px là đóng luôn cho nhạy
              if (info.offset.y > 80 || info.velocity.y > 400) {
                onClose();
              }
            }}
            // CHỈNH SỬA 2: Ép willChange tăng tốc đồ họa phần cứng phần cứng
            style={{ willChange: "transform" }}
            className={`fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl flex flex-col ${snapStyles[snapPoints]}`}
          >
            {/* CHỈNH SỬA 3: Gom cả cụm Handle + Header thành vùng nhận sự kiện kéo để vuốt nhạy hơn */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="w-full flex flex-col flex-shrink-0 cursor-grab active:cursor-grabbing touch-none select-none"
            >
              {/* Handle bar */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 bg-gray-300 rounded-full" />
              </div>

              {/* Header nằm trong vùng kéo luôn */}
              {title && (
                <div className="flex items-center justify-between px-5 pb-3 border-b border-gray-100">
                  <h3 className="text-base font-semibold text-gray-900 pointer-events-none">
                    {title}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Ngăn sự kiện kéo kích hoạt khi bấm nút X
                      onClose();
                    }}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500 text-lg pointer-events-auto"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            {/* Content — Cuộn độc lập */}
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

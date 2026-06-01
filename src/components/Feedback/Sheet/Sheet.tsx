import {
  forwardRef,
  ComponentPropsWithRef,
  MouseEvent,
  useEffect,
  createContext,
  useContext,
} from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";

// --- BƯỚC ĐỘT PHÁ: Tạo Context để dùng chung state ---
interface SheetContextType {
  onClose?: () => void;
}
export const SheetContext = createContext<SheetContextType>({});
export const useSheetContext = () => useContext(SheetContext);

export type ISheetProps = ComponentPropsWithRef<"div"> & {
  open?: boolean;
  onBackdropClick?: (e: MouseEvent<HTMLDivElement>) => void;
  onClose?: () => void;
  layout?: "docked" | "inset";
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
};

export const Sheet = forwardRef<HTMLDivElement, ISheetProps>(
  (
    {
      children,
      className = "",
      open = false,
      onBackdropClick,
      onClose,
      layout = "docked",
      radius = "3xl",
      ...rest
    },
    ref,
  ) => {
    const y = useMotionValue(0);

    // Hiệu ứng mờ dần lớp nền đen khi kéo Sheet xuống (Đỉnh cao UX)
    const dragOverlayOpacity = useTransform(y, [0, 300], [1, 0]);

    useEffect(() => {
      if (open) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [open]);

    if (typeof document === "undefined") return null;

    const radiusStyles: Record<string, string> = {
      none: "0px",
      sm: "8px",
      md: "12px",
      lg: "16px",
      xl: "20px",
      "2xl": "24px",
      "3xl": "32px",
    };

    const borderRadius = radiusStyles[radius] || "32px";

    return createPortal(
      <SheetContext.Provider value={{ onClose }}>
        <AnimatePresence>
          {open && (
            <div
              ref={ref}
              className={`fixed inset-0 z-[1000] flex items-end justify-center ${layout === "inset" ? "p-4 pb-safe-bottom" : "p-0"} ${className}`}
              {...rest}
            >
              {/* Lớp nền đen tĩnh */}
              <motion.div
                key="backdrop-static"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute inset-0 z-10 bg-black/40"
                onClick={(e) => {
                  onBackdropClick?.(e);
                  onClose?.();
                }}
              />

              {/* Lớp nền phản hồi theo lực kéo */}
              <motion.div
                key="backdrop-drag"
                style={{ opacity: dragOverlayOpacity }}
                className="absolute inset-0 z-10 bg-black/20 pointer-events-none"
              />

              {/* Lõi Sheet */}
              <motion.div
                key="drawer"
                style={{
                  y,
                  willChange: "transform",
                  touchAction: "none",
                  borderTopLeftRadius: borderRadius,
                  borderTopRightRadius: borderRadius,
                  borderBottomLeftRadius:
                    layout === "inset" ? borderRadius : "0px",
                  borderBottomRightRadius:
                    layout === "inset" ? borderRadius : "0px",
                }}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{
                  type: "tween",
                  duration: 0.35,
                  ease: [0.32, 0.94, 0.6, 1],
                }}
                drag="y"
                dragConstraints={{ top: 0 }}
                dragElastic={0.08}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 80 || info.velocity.y > 400) {
                    onClose?.();
                  }
                }}
                className="relative w-full max-h-[90vh] z-20 bg-white overflow-hidden flex flex-col shadow-2xl"
              >
                {/* Thanh cầm kéo (Drag Handle) */}
                <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mt-3 mb-1 flex-shrink-0 cursor-grab active:cursor-grabbing" />

                {children}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </SheetContext.Provider>,
      document.body,
    );
  },
);

Sheet.displayName = "Sheet";

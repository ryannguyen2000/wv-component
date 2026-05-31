import { ReactNode, HTMLAttributes } from "react";

// ================================
// Types
// ================================
interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  isPressable?: boolean;
  disabled?: boolean;
}

// ================================
// Main Card Component
// ================================
function Card({
  children,
  isPressable = false,
  disabled = false,
  className = "",
  onClick,
  ...props
}: CardProps) {
  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={[
        // Layout cơ bản
        "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden",

        // Mobile UX: Bỏ hiệu ứng chớp màu xanh/xám mặc định khi tap trên Android/iOS
        "[-webkit-tap-highlight-color:transparent]",

        // Trạng thái tương tác (nếu Card có thể click)
        isPressable && !disabled
          ? "cursor-pointer active:scale-[0.98] active:bg-gray-50/80 transition-all duration-150 ease-out"
          : "",

        // Trạng thái khóa
        disabled ? "opacity-60 cursor-not-allowed" : "",

        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

// ================================
// Sub-components
// ================================
function Header({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`px-4 py-3 border-b border-gray-50 flex items-center justify-between ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

function Body({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`px-4 py-4 text-sm text-gray-700 ${className}`} {...props}>
      {children}
    </div>
  );
}

function Footer({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`px-4 py-3 border-t border-gray-50 bg-gray-50/50 flex items-center ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// Gắn các sub-components vào Card chính để tiện import
Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export { Card };

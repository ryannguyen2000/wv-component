import { ReactNode, MouseEvent } from "react";

// ================================
// Types
// ================================
type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onPress?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

// Tối ưu hóa Mobile: Thay vì dùng hover, tập trung vào trạng thái active khi ngón tay chạm vào
const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-indigo-600 text-white active:bg-indigo-700",
  secondary: "bg-gray-100 text-gray-800 active:bg-gray-200",
  danger: "bg-red-500 text-white active:bg-red-600",
  ghost: "bg-transparent text-indigo-600 active:bg-indigo-50",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm rounded-lg",
  md: "h-11 px-4 text-base rounded-xl", // Chiều cao 44px chuẩn tap target tối thiểu của iOS
  lg: "h-13 px-6 text-lg rounded-2xl",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  loading = false,
  onPress,
  className = "",
}: ButtonProps) {
  return (
    <button
      onClick={disabled || loading ? undefined : onPress}
      disabled={disabled || loading}
      className={[
        // Layout & Typography
        "font-semibold flex items-center justify-center gap-2 select-none outline-none transition-all duration-100",

        // Mobile UX
        "[-webkit-tap-highlight-color:transparent]", // Xóa khung highlight xấu xí khi tap trên Android
        "active:scale-[0.97]", // Hiệu ứng lún nút nhẹ khi nhấn giữ giống iOS

        // Trạng thái khóa
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",

        variantStyles[variant],
        sizeStyles[size],
        fullWidth ? "w-full" : "w-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Icon Loading xoay tròn */}
      {loading && (
        <svg
          className="animate-spin h-4 w-4 text-current"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      <span>{children}</span>
    </button>
  );
}

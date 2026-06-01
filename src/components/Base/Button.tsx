import React, { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "warning" | "ghost";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  loading?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onPress?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      block = false,
      loading = false,
      startIcon,
      endIcon,
      disabled,
      className,
      onPress, // 1. BẮT BUỘC PHẢI BÓC RA Ở ĐÂY
      onClick, // 1. BẮT BUỘC PHẢI BÓC RA Ở ĐÂY
      ...props
    },
    ref,
  ) => {
    const variantStyles = {
      primary: "bg-indigo-600 !text-white active:bg-indigo-700",
      secondary: "bg-gray-100 text-gray-800 active:bg-gray-200",
      danger: "bg-red-500 !text-white active:bg-red-600",
      warning: "bg-amber-500 !text-white active:bg-amber-600",
      ghost: "bg-transparent text-indigo-600 active:bg-indigo-50",
    };

    const sizeStyles = {
      sm: "h-9 px-3 text-sm rounded-lg",
      md: "h-11 px-4 text-base rounded-xl",
      lg: "h-14 px-6 text-lg rounded-2xl",
    };

    // 2. HÀM TRUNG GIAN GOM SỰ KIỆN CLICK VÀ PRESS LẠI
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return;
      if (onPress) onPress(e); // Nếu app cũ gọi onPress thì chạy onPress
      if (onClick) onClick(e); // Nếu app mới gọi onClick thì chạy onClick
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        onClick={handleClick} // 3. GẮN HÀM XỬ LÝ VÀO ĐÚNG CHUẨN HTML
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 select-none outline-none",
          "[-webkit-tap-highlight-color:transparent] active:scale-[0.97]",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",
          variantStyles[variant],
          sizeStyles[size],
          block && "w-full",
          className,
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            {startIcon}
            <span className="truncate">{children}</span>
            {endIcon}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
import { ReactNode } from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  onBack?: () => void;
}

export function Header({
  title,
  subtitle,
  leftAction,
  rightAction,
  onBack,
}: HeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 sticky top-0 z-10">
      {/* Left */}
      <div className="w-10 flex items-center">
        {leftAction ??
          (onBack ? (
            <button
              onClick={onBack}
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          ) : null)}
      </div>

      {/* Center */}
      <div className="flex-1 text-center">
        <h1 className="text-base font-semibold text-gray-900 leading-tight">
          {title}
        </h1>
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>

      {/* Right */}
      <div className="w-10 flex items-center justify-end">
        {rightAction ?? null}
      </div>
    </div>
  );
}

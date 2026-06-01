import { useRef, useState, InputHTMLAttributes, KeyboardEvent } from "react";

// ================================
// Types
// ================================
interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  value?: string;
  onChange?: (val: string) => void;
  onSearch?: (val: string) => void;
  onClear?: () => void;
  onCancel?: () => void;
  showCancel?: boolean;
  cancelText?: string;
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  onClear,
  onCancel,
  showCancel = false,
  cancelText = "Hủy",
  placeholder = "Tìm kiếm...",
  className = "",
  disabled = false,
  ...props
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Fallback internal state nếu không truyền value từ ngoài vào
  const [internalValue, setInternalValue] = useState("");
  const displayValue = value !== undefined ? value : internalValue;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setInternalValue(val);
    onChange?.(val);
  }

  function handleClear() {
    setInternalValue("");
    onChange?.("");
    onClear?.();
    // Giữ focus lại vào input sau khi clear để bàn phím không bị thụt xuống
    inputRef.current?.focus();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      // Ẩn bàn phím khi submit search trên mobile
      inputRef.current?.blur();
      onSearch?.(displayValue);
    }
  }

  const isShowCancel = showCancel || (isFocused && onCancel);

  return (
    <div className={`flex items-center gap-3 w-full ${className}`}>
      {/* Khung Search */}
      <div
        className={[
          "flex-1 flex items-center h-10 px-3 rounded-xl transition-colors duration-200",
          disabled
            ? "bg-gray-100 opacity-60"
            : "bg-gray-100 focus-within:bg-gray-200/60",
        ].join(" ")}
      >
        {/* Icon Search */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-gray-400 flex-shrink-0"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        {/* Input */}
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          value={displayValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className={[
            "flex-1 w-full bg-transparent border-none outline-none px-2 text-[15px] text-gray-900 placeholder:text-gray-500",
            // Ẩn nút X mặc định cực xấu của Webkit
            "[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
          ].join(" ")}
          {...props}
        />

        {/* Nút Clear (x) */}
        {displayValue.length > 0 && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="w-5 h-5 flex items-center justify-center rounded-full bg-gray-300 hover:bg-gray-400 active:bg-gray-500 text-white transition-colors flex-shrink-0"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Nút Cancel (Thường dùng kiểu iOS) */}
      {isShowCancel && (
        <button
          onClick={onCancel}
          className="text-[15px] font-medium text-indigo-600 hover:text-indigo-700 active:text-indigo-800 transition-colors animate-in slide-in-from-right-4 fade-in duration-200"
        >
          {cancelText}
        </button>
      )}
    </div>
  );
}

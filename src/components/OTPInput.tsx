import { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";

// ================================
// Types
// ================================
interface OTPInputProps {
  length?: number;
  onComplete?: (otp: string) => void;
  onChange?: (otp: string) => void;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
}

export function OTPInput({
  length = 6,
  onComplete,
  onChange,
  label,
  hint,
  error,
  disabled = false,
}: OTPInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  function updateValues(newValues: string[]) {
    setValues(newValues);
    const otp = newValues.join("");
    onChange?.(otp);
    if (otp.length === length && newValues.every(Boolean)) {
      onComplete?.(otp);
    }
  }

  function handleChange(index: number, val: string) {
    // Chỉ nhận số
    const digit = val.replace(/\D/g, "").slice(-1);
    const newValues = [...values];
    newValues[index] = digit;
    updateValues(newValues);

    // Auto focus next
    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      if (values[index]) {
        const newValues = [...values];
        newValues[index] = "";
        updateValues(newValues);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newValues = [...values];
        newValues[index - 1] = "";
        updateValues(newValues);
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;

    const newValues = Array(length).fill("");
    pasted.split("").forEach((char, i) => {
      newValues[i] = char;
    });
    updateValues(newValues);

    // Focus last filled or next empty
    const lastIndex = Math.min(pasted.length, length - 1);
    inputRefs.current[lastIndex]?.focus();
  }

  function handleFocus(index: number) {
    setActiveIndex(index);
    // Select content khi focus
    inputRefs.current[index]?.select();
  }

  function handleBlur() {
    setActiveIndex(-1);
  }

  const isComplete = values.every(Boolean);

  return (
    <div className="flex flex-col gap-3">
      {/* Label */}
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}

      {/* OTP inputs */}
      <div className="flex gap-3 justify-center">
        {Array(length)
          .fill(null)
          .map((_, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={values[index]}
              disabled={disabled}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              onFocus={() => handleFocus(index)}
              onBlur={handleBlur}
              className={[
                "w-12 h-14 text-center text-xl font-bold rounded-2xl border-2 outline-none",
                "transition-all duration-150 select-none",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                error
                  ? "border-red-400 bg-red-50 text-red-600"
                  : activeIndex === index
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700 scale-105 shadow-md shadow-indigo-100"
                    : values[index]
                      ? "border-indigo-300 bg-white text-gray-900"
                      : "border-gray-200 bg-gray-50 text-gray-900",
              ].join(" ")}
            />
          ))}
      </div>

      {/* Success state */}
      {isComplete && !error && (
        <div className="flex items-center justify-center gap-1.5">
          <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <span className="text-sm text-green-600 font-medium">
            Xác nhận thành công
          </span>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-sm text-red-500 text-center">{error}</p>}

      {/* Hint */}
      {hint && !error && (
        <p className="text-xs text-gray-400 text-center">{hint}</p>
      )}
    </div>
  );
}

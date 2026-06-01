import { useState, useRef, useEffect, useCallback } from "react";
import { Sheet, SheetHeader, SheetBody, SheetFooter } from "../Feedback/Sheet";

interface TimePickerProps {
  value?: { hour: number; minute: number };
  onChange?: (time: { hour: number; minute: number }) => void;
  minuteStep?: 1 | 5 | 10 | 15 | 30;
  locale?: "vi" | "en";
  label?: string;
  placeholder?: string;
  minHour?: number;
  maxHour?: number;
}

interface WheelColumnProps {
  items: { label: string; value: number }[];
  selectedIndex: number;
  onChange: (index: number) => void;
  align?: "left" | "right" | "center";
}

function WheelColumn({
  items,
  selectedIndex,
  onChange,
  align = "center",
}: WheelColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ITEM_HEIGHT = 44;
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTop = selectedIndex * ITEM_HEIGHT;
  }, [selectedIndex, items]);

  const handleScroll = useCallback(() => {
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;
      const index = Math.round(container.scrollTop / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(index, items.length - 1));

      container.scrollTo({
        top: clamped * ITEM_HEIGHT,
        behavior: "smooth",
      });

      if (clamped !== selectedIndex) onChange(clamped);
    }, 150); // Thêm debounce 150ms để tối ưu hiệu năng cuộn
  }, [items.length, selectedIndex, onChange]);

  const alignStyles = {
    left: "justify-start pl-8",
    right: "justify-end pr-8",
    center: "justify-center",
  };

  return (
    <div
      className="relative flex-1 h-full z-10 w-full"
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full w-full overflow-y-auto snap-y snap-mandatory overscroll-contain no-scrollbar"
        style={{ scrollBehavior: "auto", WebkitOverflowScrolling: "touch" }}
      >
        <div style={{ height: ITEM_HEIGHT * 2 }} />
        {items.map((item, i) => {
          const distance = Math.abs(i - selectedIndex);
          const isSelected = distance === 0;
          const opacity = isSelected ? 1 : Math.max(0.3, 1 - distance * 0.25);
          const scale = isSelected ? 1 : Math.max(0.85, 1 - distance * 0.08);

          return (
            <div
              key={item.value}
              className={`flex items-center snap-center cursor-pointer select-none transition-all duration-150 ${alignStyles[align]}`}
              style={{
                height: ITEM_HEIGHT,
                opacity,
                transform: `scale(${scale})`,
                transformOrigin:
                  align === "right"
                    ? "right center"
                    : align === "left"
                      ? "left center"
                      : "center center",
              }}
              onClick={() => {
                onChange(i);
                containerRef.current!.scrollTo({
                  top: i * ITEM_HEIGHT,
                  behavior: "smooth",
                });
              }}
            >
              <span
                className={`${isSelected ? "text-gray-900 font-semibold" : "text-gray-500 font-medium"}`}
                style={{ fontSize: 22 }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
        <div style={{ height: ITEM_HEIGHT * 2 }} />
      </div>
    </div>
  );
}

// Giữ nguyên logic khởi tạo chuẩn xác của ông
function generateHours(min = 0, max = 23) {
  return Array.from({ length: max - min + 1 }, (_, i) => ({
    label: String(min + i).padStart(2, "0"),
    value: min + i,
  }));
}

function generateMinutes(step: number) {
  const items = [];
  for (let m = 0; m < 60; m += step) {
    items.push({ label: String(m).padStart(2, "0"), value: m });
  }
  return items;
}

function formatTime(hour: number, minute: number, locale: "vi" | "en") {
  if (locale === "en") {
    const period = hour >= 12 ? "PM" : "AM";
    const h = hour % 12 || 12;
    return `${String(h).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`;
  }
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function TimePicker({
  value,
  onChange,
  minuteStep = 1,
  locale = "vi",
  label,
  placeholder,
  minHour = 0,
  maxHour = 23,
}: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const hours = generateHours(minHour, maxHour);
  const minutes = generateMinutes(minuteStep);

  const defaultHour = value?.hour ?? new Date().getHours();
  const defaultMinute = value?.minute ?? 0;

  const [hourIndex, setHourIndex] = useState(
    Math.max(
      0,
      hours.findIndex((h) => h.value === defaultHour),
    ),
  );
  const [minuteIndex, setMinuteIndex] = useState(
    Math.max(
      0,
      minutes.findIndex((m) => m.value === defaultMinute),
    ),
  );

  const selectedHour = hours[hourIndex]?.value ?? defaultHour;
  const selectedMinute = minutes[minuteIndex]?.value ?? 0;

  function handleConfirm() {
    onChange?.({ hour: selectedHour, minute: selectedMinute });
    setIsOpen(false);
  }

  return (
    <>
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}
        <button
          onClick={() => setIsOpen(true)}
          className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border transition-all bg-white text-left ${
            value
              ? "border-indigo-300 text-gray-900"
              : "border-gray-200 text-gray-400"
          } hover:border-indigo-400 focus:outline-none focus:border-indigo-500`}
        >
          <span className="text-sm">
            {value
              ? formatTime(value.hour, value.minute, locale)
              : (placeholder ?? (locale === "vi" ? "Chọn giờ" : "Select time"))}
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-400 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </button>
      </div>

      <Sheet open={isOpen} onClose={() => setIsOpen(false)} layout="docked">
        <SheetHeader title={locale === "vi" ? "Chọn giờ" : "Select time"} />

        <SheetBody horizontalSpace={false}>
          <div className="relative flex justify-center items-center w-full max-w-[280px] mx-auto h-[220px] overflow-hidden bg-white mt-2">
            {/* Active Indicator 2 viền chuẩn iOS */}
            <div className="absolute top-1/2 left-4 right-4 h-[44px] -translate-y-1/2 z-0 border-t border-b border-gray-200 pointer-events-none" />

            {/* Lớp Fade che mờ Gradient */}
            <div className="absolute top-0 left-0 right-0 h-[88px] bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-20" />
            <div className="absolute bottom-0 left-0 right-0 h-[88px] bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-20" />

            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="relative z-10 flex-1 h-full flex flex-col items-center">
                <WheelColumn
                  items={hours}
                  selectedIndex={hourIndex}
                  onChange={setHourIndex}
                  align="right"
                />
              </div>

              {/* Căn giữa hoàn hảo cho dấu : */}
              <div className="w-8 flex items-center justify-center pb-1 z-10 select-none pointer-events-none">
                <span className="text-[26px] font-medium text-gray-900 mb-1 opacity-80">
                  :
                </span>
              </div>

              <div className="relative z-10 flex-1 h-full flex flex-col items-center">
                <WheelColumn
                  items={minutes}
                  selectedIndex={minuteIndex}
                  onChange={setMinuteIndex}
                  align="left"
                />
              </div>
            </div>
          </div>
        </SheetBody>

        <SheetFooter className="flex-col gap-3">
          <div className="w-full py-3 bg-indigo-50/70 rounded-xl text-center">
            <span className="text-[15px] font-bold text-indigo-600">
              {formatTime(selectedHour, selectedMinute, locale)}
            </span>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 active:scale-[0.98] transition-all text-[16px]"
          >
            {locale === "vi" ? "Xác nhận" : "Confirm"}
          </button>
        </SheetFooter>
      </Sheet>
    </>
  );
}

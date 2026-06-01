import { useState, useRef, useEffect, useCallback } from "react";
import { Sheet, SheetHeader, SheetBody, SheetFooter } from "../Feedback/Sheet";

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  locale?: "vi" | "en";
  placeholder?: string;
  label?: string;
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
    // Cuộn tới vị trí khởi tạo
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
    }, 150); // PM dùng 150ms để debounce chuẩn hơn 100ms
  }, [items.length, selectedIndex, onChange]);

  const alignStyles = {
    left: "items-start pl-2",
    right: "items-end pr-2",
    center: "items-center",
  };

  return (
    <div
      className="relative flex flex-col h-full z-10 w-full"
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
          const opacity = isSelected ? 1 : Math.max(0.3, 1 - distance * 0.3);
          const scale = isSelected ? 1 : Math.max(0.85, 1 - distance * 0.1);

          return (
            <div
              key={item.value}
              className={`flex flex-col justify-center snap-center cursor-pointer select-none transition-all duration-200 ${alignStyles[align]}`}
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
                className={`text-[17px] ${
                  isSelected
                    ? "text-gray-900 font-semibold"
                    : "text-gray-500 font-medium"
                }`}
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

// --- Các hàm Helper tạo mảng ngày tháng ---
const VI_MONTHS = Array.from({ length: 12 }, (_, i) => `Tháng ${i + 1}`);
const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month + 1, 0).getDate();
}
function generateDays(month: number, year: number) {
  return Array.from({ length: getDaysInMonth(month, year) }, (_, i) => ({
    label: String(i + 1).padStart(2, "0"),
    value: i + 1,
  }));
}
function generateMonths(locale: "vi" | "en") {
  return (locale === "vi" ? VI_MONTHS : EN_MONTHS).map((name, i) => ({
    label: name,
    value: i,
  }));
}
function generateYears(minDate: Date, maxDate: Date) {
  const years = [];
  for (let y = minDate.getFullYear(); y <= maxDate.getFullYear(); y++)
    years.push({ label: String(y), value: y });
  return years;
}
function formatDate(date: Date, locale: "vi" | "en") {
  if (locale === "vi")
    return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
  return `${EN_MONTHS[date.getMonth()]} ${String(date.getDate()).padStart(2, "0")}, ${date.getFullYear()}`;
}

// --- Component Chính ---
export function DatePicker({
  value,
  onChange,
  minDate = new Date(1990, 0, 1),
  maxDate = new Date(2035, 11, 31),
  locale = "vi",
  placeholder,
  label,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const today = value ?? new Date();

  const years = generateYears(minDate, maxDate);
  const months = generateMonths(locale);

  const [yearIndex, setYearIndex] = useState(
    Math.max(
      0,
      years.findIndex((y) => y.value === today.getFullYear()),
    ),
  );
  const [monthIndex, setMonthIndex] = useState(today.getMonth());
  const [dayIndex, setDayIndex] = useState(today.getDate() - 1);

  const selectedYear = years[yearIndex]?.value ?? today.getFullYear();
  const days = generateDays(monthIndex, selectedYear);

  useEffect(() => {
    const maxDay = getDaysInMonth(monthIndex, selectedYear);
    if (dayIndex >= maxDay) setDayIndex(maxDay - 1);
  }, [monthIndex, selectedYear, dayIndex]);

  const selectedDate = new Date(
    selectedYear,
    monthIndex,
    Math.min(dayIndex + 1, getDaysInMonth(monthIndex, selectedYear)),
  );

  function handleConfirm() {
    onChange?.(selectedDate);
    setIsOpen(false);
  }

  return (
    <>
      {/* Input Trigger */}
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
              ? formatDate(value, locale)
              : (placeholder ??
                (locale === "vi" ? "Chọn ngày" : "Select date"))}
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-400 flex-shrink-0"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </button>
      </div>

      <Sheet open={isOpen} onClose={() => setIsOpen(false)} layout="docked">
        <SheetHeader title={locale === "vi" ? "Chọn ngày" : "Select date"} />

        <SheetBody horizontalSpace={false}>
          {/* Lấy cách dàn layout và tỷ lệ của PM */}
          <div className="relative flex justify-center items-center w-full max-w-[360px] mx-auto h-[220px] overflow-hidden bg-white mt-2">
            {/* Active Indicator 2 viền chuẩn iOS từ source PM */}
            <div className="absolute top-1/2 left-4 right-4 h-[44px] -translate-y-1/2 z-0 border-t border-b border-gray-200 pointer-events-none" />

            {/* Các lớp Fade che mờ ở trên và dưới (Dùng Gradient giống PM) */}
            <div className="absolute top-0 left-0 right-0 h-[88px] bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-20" />
            <div className="absolute bottom-0 left-0 right-0 h-[88px] bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-20" />

            <div className="absolute inset-0 flex items-center justify-center px-4">
              {/* Tỷ lệ 0.8 */}
              <div className="relative z-10 flex-[0.8] h-full flex flex-col items-center">
                <WheelColumn
                  items={days}
                  selectedIndex={Math.min(dayIndex, days.length - 1)}
                  onChange={setDayIndex}
                  align="right"
                />
              </div>

              {/* Tỷ lệ 1.2 cho Tháng vì chữ dài hơn */}
              <div className="relative z-10 flex-[1.2] h-full flex flex-col items-center">
                <WheelColumn
                  items={months}
                  selectedIndex={monthIndex}
                  onChange={setMonthIndex}
                  align="center"
                />
              </div>

              {/* Tỷ lệ 1 */}
              <div className="relative z-10 flex-1 h-full flex flex-col items-center">
                <WheelColumn
                  items={years}
                  selectedIndex={yearIndex}
                  onChange={setYearIndex}
                  align="left"
                />
              </div>
            </div>
          </div>
        </SheetBody>

        <SheetFooter className="flex-col gap-3">
          <div className="w-full py-3 bg-indigo-50/70 rounded-xl text-center">
            <span className="text-[15px] font-bold text-indigo-600">
              {formatDate(selectedDate, locale)}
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

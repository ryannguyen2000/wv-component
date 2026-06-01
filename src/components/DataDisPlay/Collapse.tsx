import { ReactNode, useState, useRef, useEffect } from "react";

// ================================
// Types
// ================================
interface CollapseItem {
  id: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
}

interface CollapseProps {
  items: CollapseItem[];
  defaultOpenId?: string | string[];
  multiple?: boolean; // cho phép mở nhiều cùng lúc
  variant?: "default" | "card" | "flush";
}

// ================================
// Single Collapse Item
// ================================
function CollapsePanel({
  item,
  isOpen,
  onToggle,
  variant,
}: {
  item: CollapseItem;
  isOpen: boolean;
  onToggle: () => void;
  variant: "default" | "card" | "flush";
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (!contentRef.current) return;
    if (isOpen) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  const wrapperStyles = {
    default: "border border-gray-200 rounded-xl overflow-hidden",
    card: "bg-white rounded-xl shadow-sm overflow-hidden",
    flush: "border-b border-gray-200 last:border-b-0",
  };

  const headerStyles = {
    default: "px-4 py-3.5 bg-white hover:bg-gray-50",
    card: "px-4 py-3.5 bg-white hover:bg-gray-50",
    flush: "px-0 py-3.5 hover:bg-transparent",
  };

  return (
    <div className={wrapperStyles[variant]}>
      {/* Header */}
      <button
        onClick={onToggle}
        className={[
          "w-full flex items-center justify-between gap-3 text-left transition-colors duration-150",
          headerStyles[variant],
        ].join(" ")}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {item.icon && (
            <span className="flex-shrink-0 text-indigo-600">{item.icon}</span>
          )}
          <div className="flex-1 min-w-0">
            <p
              className={[
                "font-medium text-gray-900 truncate",
                isOpen ? "text-indigo-600" : "",
              ].join(" ")}
            >
              {item.title}
            </p>
            {item.subtitle && (
              <p className="text-xs text-gray-400 mt-0.5 truncate">
                {item.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Chevron */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={[
            "flex-shrink-0 text-gray-400 transition-transform duration-300",
            isOpen ? "rotate-180 text-indigo-600" : "",
          ].join(" ")}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Content với smooth animation */}
      <div
        style={{
          height: `${height}px`,
          overflow: "hidden",
          transition: "height 0.3s ease",
        }}
      >
        <div ref={contentRef}>
          <div
            className={[
              "text-sm text-gray-600",
              variant === "flush" ? "pb-4" : "px-4 pb-4",
            ].join(" ")}
          >
            {item.children}
          </div>
        </div>
      </div>
    </div>
  );
}

// ================================
// Collapse
// ================================
export function Collapse({
  items,
  defaultOpenId,
  multiple = false,
  variant = "default",
}: CollapseProps) {
  const defaultOpen = defaultOpenId
    ? Array.isArray(defaultOpenId)
      ? defaultOpenId
      : [defaultOpenId]
    : [];

  const [openIds, setOpenIds] = useState<string[]>(defaultOpen);

  function toggle(id: string) {
    if (multiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  }

  return (
    <div
      className={[
        "w-full",
        variant !== "flush" ? "flex flex-col gap-2" : "",
      ].join(" ")}
    >
      {items.map((item) => (
        <CollapsePanel
          key={item.id}
          item={item}
          isOpen={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
          variant={variant}
        />
      ))}
    </div>
  );
}

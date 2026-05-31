import { ReactNode, useState } from "react";

// ================================
// Types
// ================================
interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: number;
  disabled?: boolean;
}

interface TabsProps {
  items: TabItem[];
  defaultActive?: string;
  onChange?: (id: string) => void;
  variant?: "line" | "pill" | "card";
  children?: (activeId: string) => ReactNode;
}

// ================================
// Tabs
// ================================
export function Tabs({
  items,
  defaultActive,
  onChange,
  variant = "line",
  children,
}: TabsProps) {
  const [activeId, setActiveId] = useState(defaultActive ?? items[0]?.id);

  function handleChange(id: string) {
    setActiveId(id);
    onChange?.(id);
  }

  return (
    <div className="flex flex-col w-full">
      {/* Tab bar */}
      <div
        className={[
          "flex w-full",
          variant === "line" ? "border-b border-gray-200" : "",
          variant === "pill" ? "bg-gray-100 rounded-xl p-1 gap-1" : "",
          variant === "card" ? "gap-2" : "",
        ].join(" ")}
      >
        {items.map((item) => (
          <TabButton
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            variant={variant}
            onClick={() => !item.disabled && handleChange(item.id)}
          />
        ))}
      </div>

      {/* Content */}
      {children && <div className="flex-1 mt-4">{children(activeId)}</div>}
    </div>
  );
}

// ================================
// Tab Button
// ================================
interface TabButtonProps {
  item: TabItem;
  isActive: boolean;
  variant: "line" | "pill" | "card";
  onClick: () => void;
}

function TabButton({ item, isActive, variant, onClick }: TabButtonProps) {
  const base =
    "flex items-center justify-center gap-1.5 transition-all duration-200 select-none relative";

  const styles = {
    line: [
      base,
      "flex-1 py-3 text-sm font-medium border-b-2 -mb-px",
      isActive
        ? "border-indigo-600 text-indigo-600"
        : "border-transparent text-gray-500 hover:text-gray-700",
      item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
    ].join(" "),

    pill: [
      base,
      "flex-1 py-2 px-3 text-sm font-medium rounded-lg",
      isActive
        ? "bg-white text-indigo-600 shadow-sm"
        : "text-gray-500 hover:text-gray-700",
      item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
    ].join(" "),

    card: [
      base,
      "flex-1 py-3 px-4 text-sm font-medium rounded-xl border-2",
      isActive
        ? "border-indigo-600 bg-indigo-50 text-indigo-600"
        : "border-gray-200 bg-white text-gray-500 hover:border-gray-300",
      item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
    ].join(" "),
  };

  return (
    <button className={styles[variant]} onClick={onClick}>
      {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
      <span>{item.label}</span>
      {item.badge !== undefined && item.badge > 0 && (
        <span className="ml-1 min-w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full px-1">
          {item.badge > 99 ? "99+" : item.badge}
        </span>
      )}
    </button>
  );
}

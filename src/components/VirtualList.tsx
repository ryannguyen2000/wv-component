import { useRef, useState, useMemo, ReactNode, UIEvent } from "react";

// ================================
// Types
// ================================
interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  renderItem: (item: T, index: number) => ReactNode;
  containerHeight?: number | string;
  overscan?: number;
  className?: string;
}

export function VirtualList<T>({
  items,
  itemHeight,
  renderItem,
  containerHeight = "100%",
  overscan = 3, // Render dư ra 3 item phía trên và dưới để chống chớp trắng khi scroll nhanh
  className = "",
}: VirtualListProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  // Tổng chiều cao giả lập của toàn bộ list (VD: 5000 items * 80px = 400,000px)
  const totalHeight = items.length * itemHeight;

  // Cập nhật vị trí cuộn mỗi khi user vuốt
  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    // Dùng requestAnimationFrame nếu muốn tối ưu cực độ, nhưng với React 18+ auto-batching thì setState thẳng ở đây vẫn rất mượt
    setScrollTop(e.currentTarget.scrollTop);
  };

  // Tính toán chỉ số của các item cần render
  const { startIndex, endIndex } = useMemo(() => {
    const start = Math.floor(scrollTop / itemHeight);

    // Nếu chưa render DOM (clientHeight = 0), lấy tạm một giá trị ước lượng cho màn hình mobile (VD: 800px)
    const clientHeight = containerRef.current?.clientHeight || 800;
    const visibleNodeCount = Math.ceil(clientHeight / itemHeight);

    const end = Math.min(items.length - 1, start + visibleNodeCount);

    return { startIndex: start, endIndex: end };
  }, [scrollTop, itemHeight, items.length]);

  // Cộng trừ thêm vùng overscan an toàn
  const renderStart = Math.max(0, startIndex - overscan);
  const renderEnd = Math.min(items.length - 1, endIndex + overscan);

  // Cắt mảng data gốc lấy đúng đoạn cần thiết
  const visibleItems = items.slice(renderStart, renderEnd + 1);

  // Tính độ dời (offset) để đẩy đoạn DOM này xuống đúng vị trí trên thanh cuộn
  const offsetY = renderStart * itemHeight;

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className={`overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden ${className}`}
      style={{ height: containerHeight }}
    >
      {/* Container giả lập chiều cao tổng */}
      <div style={{ height: totalHeight, position: "relative" }}>
        {/* Khối chứa các phần tử thực sự được render, dùng translateY đẩy xuống để tăng tốc độ GPU */}
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleItems.map((item, index) => {
            const actualIndex = renderStart + index;
            return (
              <div key={actualIndex} style={{ height: itemHeight }}>
                {renderItem(item, actualIndex)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

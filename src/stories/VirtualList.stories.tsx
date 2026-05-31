import type { Meta, StoryObj } from "@storybook/react";
import { VirtualList } from "../components/VirtualList";
import { Card } from "../components/Card";

const meta: Meta<typeof VirtualList> = {
  title: "mini-app-component/VirtualList",
  component: VirtualList,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;

// ================================
// Tạo 5000 data giả lập
// ================================
const mockData5000 = Array.from({ length: 5000 }, (_, i) => ({
  id: `item-${i}`,
  name: `Khách hàng #${i + 1}`,
  email: `customer${i + 1}@example.com`,
  status: i % 3 === 0 ? "VIP" : "Thường",
}));

export const Demo5000Items: StoryObj<typeof VirtualList> = {
  render: () => {
    return (
      <div
        style={{
          width: 320,
          border: "1px solid #eee",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {/* Header giả */}
        <div className="px-4 py-3 bg-white border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Danh bạ khách hàng</h3>
          <p className="text-xs text-gray-500">Tổng cộng: 5,000 người</p>
        </div>

        {/* Khung chứa list, ép chiều cao cố định để scroll */}
        <div className="bg-gray-50">
          <VirtualList
            items={mockData5000}
            itemHeight={96} // Chiều cao cố định của mỗi item (Card height + padding/margin)
            containerHeight={500} // Khung nhìn cao 500px
            renderItem={(item, index) => (
              <div className="px-4 py-2">
                <Card
                  isPressable
                  onClick={() => alert(`Đã chọn: ${item.name}`)}
                >
                  <Card.Body className="flex items-center justify-between !py-3">
                    <div>
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.email}</p>
                    </div>
                    {item.status === "VIP" ? (
                      <span className="text-[10px] font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full uppercase tracking-wide">
                        VIP
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-full uppercase tracking-wide">
                        {item.status}
                      </span>
                    )}
                  </Card.Body>
                </Card>
              </div>
            )}
          />
        </div>
      </div>
    );
  },
};

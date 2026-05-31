import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "../components/Card";

const meta: Meta<typeof Card> = {
  title: "mini-app-component/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Card>
        <Card.Header>
          <h3 className="font-semibold text-gray-900">Chi tiết đơn hàng</h3>
          <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
            Mới
          </span>
        </Card.Header>
        <Card.Body>
          Đơn hàng #12345 đã được xác nhận và đang chờ giao cho đơn vị vận
          chuyển.
        </Card.Body>
        <Card.Footer>
          <span className="text-xs text-gray-500">Cập nhật 2 phút trước</span>
        </Card.Footer>
      </Card>
    </div>
  ),
};

export const Pressable: Story = {
  render: () => (
    <div
      style={{ width: 320, display: "flex", flexDirection: "column", gap: 12 }}
    >
      <Card isPressable onClick={() => alert("Đã chọn thanh toán MoMo!")}>
        <Card.Body className="flex items-center gap-3">
          <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">
            M
          </div>
          <span className="font-medium text-gray-900">Thanh toán qua MoMo</span>
        </Card.Body>
      </Card>

      <Card isPressable onClick={() => alert("Đã chọn thanh toán ZaloPay!")}>
        <Card.Body className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">
            Z
          </div>
          <span className="font-medium text-gray-900">
            Thanh toán qua ZaloPay
          </span>
        </Card.Body>
      </Card>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Card disabled isPressable>
        <Card.Body className="flex items-center justify-between">
          <span className="font-medium text-gray-900">Voucher giảm 50K</span>
          <span className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded-md">
            Đã hết hạn
          </span>
        </Card.Body>
      </Card>
    </div>
  ),
};

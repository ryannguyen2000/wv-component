import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "../components/Tabs";

const meta: Meta<typeof Tabs> = {
  title: "mini-app-component/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const items = [
  { id: "all", label: "Tất cả" },
  { id: "upcoming", label: "Sắp tới", badge: 3 },
  { id: "done", label: "Hoàn thành" },
  { id: "cancelled", label: "Đã huỷ", disabled: true },
];

export const Line: Story = {
  render: () => (
    <Tabs
      items={items}
      variant="line"
      onChange={(id) => console.log("active:", id)}
    >
      {(activeId) => (
        <div className="p-4 text-sm text-gray-600">
          Nội dung tab: <strong>{activeId}</strong>
        </div>
      )}
    </Tabs>
  ),
};

export const Pill: Story = {
  render: () => (
    <Tabs items={items} variant="pill">
      {(activeId) => (
        <div className="p-4 text-sm text-gray-600">
          Nội dung tab: <strong>{activeId}</strong>
        </div>
      )}
    </Tabs>
  ),
};

export const Card: Story = {
  render: () => (
    <Tabs
      items={[
        { id: "service", label: "✂️ Dịch vụ" },
        { id: "staff", label: "👤 Nhân viên" },
        { id: "review", label: "⭐ Đánh giá" },
      ]}
      variant="card"
    >
      {(activeId) => (
        <div className="p-4 text-sm text-gray-600">
          Nội dung tab: <strong>{activeId}</strong>
        </div>
      )}
    </Tabs>
  ),
};

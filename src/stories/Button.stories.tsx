import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";

const meta: Meta<typeof Button> = {
  title: "mini-app-component/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Variants: Story = {
  render: () => (
    <div
      style={{ width: 320, display: "flex", flexDirection: "column", gap: 12 }}
    >
      <Button variant="primary" onPress={() => alert("Primary tapped")}>
        Primary Button
      </Button>
      <Button variant="secondary" onPress={() => alert("Secondary tapped")}>
        Secondary Button
      </Button>
      <Button variant="danger" onPress={() => alert("Danger tapped")}>
        Danger Button
      </Button>
      <Button variant="ghost" onPress={() => alert("Ghost tapped")}>
        Ghost Button
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div
      style={{
        width: 320,
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
      }}
    >
      <Button size="sm">Small (32px)</Button>
      <Button size="md">Medium (44px)</Button>
      <Button size="lg">Large (52px)</Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div
      style={{ width: 320, display: "flex", flexDirection: "column", gap: 12 }}
    >
      <Button loading variant="primary">
        Đang tải dữ liệu
      </Button>
      <Button disabled variant="primary">
        Không thể tương tác
      </Button>
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Button fullWidth variant="primary" size="lg">
        Thanh toán ngay
      </Button>
    </div>
  ),
};

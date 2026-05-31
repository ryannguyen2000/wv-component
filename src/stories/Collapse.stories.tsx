import type { Meta, StoryObj } from "@storybook/react";
import { Collapse } from "../components/Collapse";

const meta: Meta<typeof Collapse> = {
  title: "mini-app-component/Collapse",
  component: Collapse,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof Collapse>;

const faqItems = [
  {
    id: "1",
    title: "Làm thế nào để đặt lịch?",
    subtitle: "Hướng dẫn đặt lịch nhanh",
    children: (
      <p>
        Bạn chọn dịch vụ → chọn nhân viên → chọn ngày giờ → xác nhận. Chỉ mất 30
        giây!
      </p>
    ),
  },
  {
    id: "2",
    title: "Có thể huỷ lịch không?",
    children: (
      <p>Có thể huỷ trước 2 tiếng. Vào mục "Lịch sử" → chọn lịch → nhấn huỷ.</p>
    ),
  },
  {
    id: "3",
    title: "Thanh toán như thế nào?",
    children: <p>Hỗ trợ tiền mặt, chuyển khoản, ví điện tử MoMo, ZaloPay.</p>,
  },
];

export const Default: Story = {
  render: () => <Collapse items={faqItems} defaultOpenId="1" />,
};

export const Card: Story = {
  render: () => <Collapse items={faqItems} variant="card" />,
};

export const Flush: Story = {
  render: () => <Collapse items={faqItems} variant="flush" />,
};

export const Multiple: Story = {
  render: () => (
    <Collapse items={faqItems} multiple defaultOpenId={["1", "2"]} />
  ),
};

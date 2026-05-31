import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { DatePicker } from "../components/DatePicker";

const meta: Meta<typeof DatePicker> = {
  title: "mini-app-component/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div style={{ width: 320 }}>
        <DatePicker
          value={date}
          onChange={setDate}
          label="Ngày khởi hành"
          locale="vi"
        />
        {date && (
          <p style={{ marginTop: 12, fontSize: 13, color: "#666" }}>
            Đã chọn: {date.toLocaleDateString("vi-VN")}
          </p>
        )}
      </div>
    );
  },
};

export const LimitDateRange: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div style={{ width: 320 }}>
        <DatePicker
          value={date}
          onChange={setDate}
          label="Chọn ngày (Giới hạn 2024 - 2028)"
          minDate={new Date(2024, 0, 1)}
          maxDate={new Date(2028, 11, 31)}
          locale="vi"
        />
      </div>
    );
  },
};

export const EnglishLocale: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div style={{ width: 320 }}>
        <DatePicker
          value={date}
          onChange={setDate}
          label="Select Birthday"
          locale="en"
          placeholder="Choose your birth date"
        />
      </div>
    );
  },
};

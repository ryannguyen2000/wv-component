import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { TimePicker } from "../components/TimePicker";

const meta: Meta<typeof TimePicker> = {
  title: "mini-app-component/TimePicker",
  component: TimePicker,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof TimePicker>;

export const Default: Story = {
  render: () => {
    const [time, setTime] = useState<
      { hour: number; minute: number } | undefined
    >();
    return (
      <div style={{ width: 320 }}>
        <TimePicker
          value={time}
          onChange={setTime}
          label="Chọn giờ đặt lịch"
          locale="vi"
        />
        {time && (
          <p style={{ marginTop: 12, fontSize: 13, color: "#666" }}>
            Đã chọn: {String(time.hour).padStart(2, "0")}:
            {String(time.minute).padStart(2, "0")}
          </p>
        )}
      </div>
    );
  },
};

export const BusinessHours: Story = {
  render: () => {
    const [time, setTime] = useState<
      { hour: number; minute: number } | undefined
    >();
    return (
      <div style={{ width: 320 }}>
        <TimePicker
          value={time}
          onChange={setTime}
          label="Giờ làm việc (8:00 - 20:00)"
          minHour={8}
          maxHour={20}
          minuteStep={30}
          locale="vi"
        />
      </div>
    );
  },
};

export const English: Story = {
  render: () => {
    const [time, setTime] = useState<
      { hour: number; minute: number } | undefined
    >();
    return (
      <div style={{ width: 320 }}>
        <TimePicker
          value={time}
          onChange={setTime}
          label="Select time"
          locale="en"
          minuteStep={15}
        />
      </div>
    );
  },
};

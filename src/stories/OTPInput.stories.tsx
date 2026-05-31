import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { OTPInput } from "../components/OTPInput";

const meta: Meta<typeof OTPInput> = {
  title: "mini-app-component/OTPInput",
  component: OTPInput,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof OTPInput>;

export const Default: Story = {
  render: () => {
    const [otp, setOtp] = useState("");
    return (
      <div style={{ width: 320 }}>
        <OTPInput
          length={6}
          label="Nhập mã OTP"
          hint="Mã OTP đã được gửi đến số điện thoại của bạn"
          onChange={setOtp}
          onComplete={(val) => alert(`OTP hoàn thành: ${val}`)}
        />
        <p
          style={{
            marginTop: 12,
            fontSize: 13,
            color: "#666",
            textAlign: "center",
          }}
        >
          OTP: {otp || "______"}
        </p>
      </div>
    );
  },
};

export const FourDigits: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <OTPInput
        length={4}
        label="Nhập mã PIN"
        hint="Mã PIN 4 số"
        onComplete={(val) => alert(`PIN: ${val}`)}
      />
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <OTPInput
        length={6}
        label="Nhập mã OTP"
        error="Mã OTP không đúng. Vui lòng thử lại!"
      />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <OTPInput length={6} label="Nhập mã OTP" disabled hint="Đang xử lý..." />
    </div>
  ),
};

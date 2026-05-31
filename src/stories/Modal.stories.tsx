import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "../components/Modal";
import { Button } from "../components/Button";

const meta: Meta<typeof Modal> = {
  title: "mini-app-component/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onPress={() => setOpen(true)}>Mở Modal</Button>
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Xác nhận đặt lịch"
          footer={
            <div className="flex gap-3">
              <Button
                fullWidth
                variant="secondary"
                onPress={() => setOpen(false)}
              >
                Huỷ
              </Button>
              <Button fullWidth onPress={() => setOpen(false)}>
                Xác nhận
              </Button>
            </div>
          }
        >
          <p className="text-gray-600 text-sm">
            Bạn có chắc muốn đặt lịch cắt tóc lúc 14:00 ngày 15/06/2026 không?
          </p>
        </Modal>
      </div>
    );
  },
};

export const Sizes: Story = {
  render: () => {
    const [size, setSize] = useState<"sm" | "md" | "lg" | null>(null);
    return (
      <div className="flex gap-2">
        {(["sm", "md", "lg"] as const).map((s) => (
          <Button key={s} variant="secondary" onPress={() => setSize(s)}>
            {s.toUpperCase()}
          </Button>
        ))}
        {size && (
          <Modal
            isOpen={!!size}
            onClose={() => setSize(null)}
            title={`Modal ${size.toUpperCase()}`}
            size={size}
          >
            <p className="text-gray-600 text-sm">Đây là modal size {size}.</p>
          </Modal>
        )}
      </div>
    );
  },
};

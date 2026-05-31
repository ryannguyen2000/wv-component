import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { SearchBar } from "../components/SearchBar";

const meta: Meta<typeof SearchBar> = {
  title: "mini-app-component/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <SearchBar placeholder="Tìm kiếm sản phẩm..." />
    </div>
  ),
};

export const WithCancelButton: Story = {
  render: () => {
    const [val, setVal] = useState("");
    return (
      <div style={{ width: 320 }}>
        <SearchBar
          value={val}
          onChange={setVal}
          placeholder="Tìm quán ăn, trà sữa..."
          showCancel
          onCancel={() => {
            setVal("");
            alert("Đã bấm Hủy!");
          }}
        />
        <p className="mt-4 text-sm text-gray-500">
          Từ khóa: {val || "Chưa nhập"}
        </p>
      </div>
    );
  },
};

export const SearchEventDemo: Story = {
  render: () => {
    const [result, setResult] = useState<string | null>(null);

    return (
      <div style={{ width: 320 }}>
        <SearchBar
          placeholder="Nhập và bấm Enter/Search..."
          onSearch={(val) => setResult(`Đang tìm kiếm cho: "${val}"...`)}
          onClear={() => setResult(null)}
        />

        {result && (
          <div className="mt-4 p-4 bg-indigo-50 text-indigo-700 text-sm rounded-xl font-medium animate-in fade-in zoom-in-95">
            {result}
          </div>
        )}
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <SearchBar
        placeholder="Không thể tìm kiếm lúc này..."
        disabled
        value="Hệ thống bảo trì"
      />
    </div>
  ),
};

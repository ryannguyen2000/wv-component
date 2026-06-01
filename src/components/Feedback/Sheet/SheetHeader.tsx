import { ComponentPropsWithRef, FC, ReactNode } from "react";
import { useSheetContext } from "./Sheet";

export type ISheetHeaderProps = ComponentPropsWithRef<"div"> & {
  title?: ReactNode;
  backIcon?: boolean | ReactNode;
  onBackClick?: () => void;
  closeIcon?: boolean | ReactNode;
  onCloseClick?: () => void; // Vẫn cho phép truyền prop này để ghi đè nếu muốn
};

export const SheetHeader: FC<ISheetHeaderProps> = ({
  title,
  backIcon,
  onBackClick,
  closeIcon = true, // Mặc định hiện nút Close
  onCloseClick,
  className = "",
  ...rest
}) => {
  // Tự động lấy hàm onClose từ Component Sheet bọc ngoài
  const { onClose } = useSheetContext();
  const handleClose = onCloseClick || onClose;

  return (
    <div
      className={`flex items-center justify-between px-4 py-3 border-b border-gray-100 w-full flex-shrink-0 ${className}`}
      {...rest}
    >
      <div className="w-10 flex items-center justify-start">
        {backIcon && (
          <button onClick={onBackClick} className="text-gray-800 p-1">
            {typeof backIcon === "boolean" ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            ) : (
              backIcon
            )}
          </button>
        )}
      </div>

      <div className="flex-1 text-center font-semibold text-base text-gray-900 truncate">
        {title}
      </div>

      <div className="w-10 flex items-center justify-end">
        {(closeIcon || handleClose) && (
          <button
            onClick={handleClose}
            className="text-gray-500 hover:bg-gray-100 rounded-full p-1 transition-colors"
          >
            {closeIcon && typeof closeIcon !== "boolean" ? (
              closeIcon
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

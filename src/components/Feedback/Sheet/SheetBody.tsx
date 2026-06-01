import { ComponentPropsWithRef, FC } from "react";

export type ISheetBodyProps = ComponentPropsWithRef<"div"> & {
  horizontalSpace?: boolean;
};

export const SheetBody: FC<ISheetBodyProps> = ({
  horizontalSpace = true,
  className = "",
  children,
  ...rest
}) => (
  <div
    className={`w-full flex-1 overflow-y-auto overscroll-contain pt-2 pb-4 ${horizontalSpace ? "px-4" : ""} ${className}`}
    // Đảm bảo nội dung không bị che bởi thanh điều hướng vuốt của iPhone
    onPointerDown={(e) => e.stopPropagation()}
    style={{
      paddingBottom:
        "calc(var(--ejsc-safe-bottom, env(safe-area-inset-bottom, 0px)) + 16px)",
    }}
    {...rest}
  >
    {children}
  </div>
);

import { ComponentPropsWithRef, FC } from "react";

export type ISheetFooterProps = ComponentPropsWithRef<"div">;

export const SheetFooter: FC<ISheetFooterProps> = ({
  className = "",
  children,
  ...rest
}) => (
  <div
    className={`w-full flex flex-row items-center gap-3 p-4 border-t border-gray-100 bg-white flex-shrink-0 ${className}`}
    style={{
      paddingBottom:
        "calc(var(--ejsc-safe-bottom, env(safe-area-inset-bottom, 0px)) + 16px)",
    }}
    {...rest}
  >
    {children}
  </div>
);

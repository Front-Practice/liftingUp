import type { FC, MouseEventHandler, ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClose: MouseEventHandler;
  isShow: boolean;
}

const Popup: FC<Props> = ({ children, onClose, isShow = false }) => {
  return (
    isShow && (
      <>
        <div
          className="fixed top-0 left-0 w-full h-screen bg-black/30 z-40"
          onClick={onClose}
        ></div>
        <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {children}
        </div>
      </>
    )
  );
};

export default Popup;
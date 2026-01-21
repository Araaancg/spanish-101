"use client";
import React, { ForwardedRef, forwardRef } from "react";
import { HiOutlineX } from "react-icons/hi";
import Button from "../button/Button";
import "./modal.css";

interface IModal {
  onClose: () => void;
  isOpen: boolean;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

const Modal = forwardRef<HTMLDivElement, IModal>(
  (
    { title, onClose, children, isOpen, className }: IModal,
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const showClass = isOpen ? "flex" : "hidden";

    return (
      <div className={`modal ${showClass}`}>
        <div className={`modal-container ${className}`} ref={ref}>
          <div className="flex justify-between items-center w-full mb-4 p-5">
            {title && <h5 className="text-xl font-bold pl-3">{title}</h5>}
            <Button type="button" onClick={onClose} variant="no-color" size="xs">
              <HiOutlineX size={24} />
            </Button>
          </div>
          {children}
        </div>
      </div>
    );
  }
);
Modal.displayName = "Modal";

export default Modal;
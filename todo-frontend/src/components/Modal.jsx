// components/Modal.jsx
import React from "react";
import "./modal.css"; // we'll define styles separately
import { useApp } from "../context/AppContext";
import CloseIcon from "@mui/icons-material/Close";

const Modal = ({ isOpen, onClose, children }) => {
  const { modal } = useApp();
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div onClick={(e)=>e.stopPropagation()} className={`modal-content ${isOpen ? "open" : "close"}`}>
        <button className="modal-close" onClick={onClose}>
          <CloseIcon />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;

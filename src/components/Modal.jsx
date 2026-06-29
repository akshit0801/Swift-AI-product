import React from 'react';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="mov" onClick={(e) => e.target.className === 'mov' && onClose()}>
      <div className="mbox fade">
        <div className="mh">
          <div className="mt2">{title}</div>
          <button className="mx" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

import React, { useEffect } from 'react';

export const Toast = ({ message, type = 'g', onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const bg = type === 'g' ? '#10B981' : type === 'r' ? '#EF4444' : '#1B3FA0';

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: bg,
        color: 'white',
        padding: '10px 22px',
        borderRadius: '99px',
        fontWeight: '600',
        fontSize: '13px',
        zIndex: 9999,
        boxShadow: '0 4px 16px rgba(0,0,0,.2)',
        animation: 'fi .3s ease',
      }}
    >
      {message}
    </div>
  );
};

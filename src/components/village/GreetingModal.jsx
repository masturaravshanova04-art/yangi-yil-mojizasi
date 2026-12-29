import { useEffect } from 'react';
import './SnowVillage.css';

export default function GreetingModal({ text, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose} role="presentation">
      <div
        className="modal__card"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="modal__text">{text}</p>
        <button className="modal__close" onClick={onClose}>
          Yopish
        </button>
      </div>
    </div>
  );
}
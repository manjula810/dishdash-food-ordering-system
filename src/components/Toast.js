// src/components/Toast.js
import { useState, useEffect } from "react";// Make sure to add CSS below

export function Toast({ message, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 2000); // Auto-hide after 2 seconds
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="toast-notification">
      <span className="toast-icon"></span>
      {message}
    </div>
  );
}
import React, { useState, useEffect } from 'react';

export default function Alert({ alert, duration = 3000 }) {
  const [visible, setVisible] = useState(!!alert);

  useEffect(() => {
    setVisible(!!alert);
  }, [alert]);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        setVisible(false);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration]);

  if (!visible || !alert) return null;

  return (
    <div className="alert alert-warning alert-dismissible fade show" role="alert">
      <strong>{alert}</strong>
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={() => setVisible(false)}
      ></button>
    </div>
  );
}

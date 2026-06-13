import React from 'react';
import './Badge.css';

/**
 * Reusable badge component for status display.
 *
 * @param {Object} props
 * @param {string} props.label - Badge text
 * @param {string} props.color - Text color (hex)
 * @param {string} props.bgColor - Background color (hex)
 * @param {boolean} props.dot - Show colored dot indicator
 */
const Badge = ({ label, color, bgColor, dot = true }) => {
  return (
    <span
      className={`badge ${dot ? 'badge-dot' : ''}`}
      style={{ color, backgroundColor: bgColor }}
    >
      {dot && (
        <span
          className="badge-dot-indicator"
          style={{ backgroundColor: color }}
        />
      )}
      {label}
    </span>
  );
};

export default Badge;

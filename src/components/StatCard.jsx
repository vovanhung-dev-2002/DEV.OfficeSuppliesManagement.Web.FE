import React from 'react';
import './StatCard.css';

/**
 * Statistics card component for dashboard.
 *
 * @param {Object} props
 * @param {string} props.label - Card label
 * @param {string|number} props.value - Main value
 * @param {React.ReactNode} props.icon - Icon component
 * @param {string} props.iconBg - Icon background color
 * @param {string} props.iconColor - Icon color
 * @param {string} props.change - Optional change text
 * @param {boolean} props.positive - Whether change is positive
 */
const StatCard = ({ label, value, icon, iconBg, iconColor, change, positive }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-icon" style={{ backgroundColor: iconBg || '#eff6ff', color: iconColor || '#3b82f6' }}>
        {icon}
      </div>
      <div className="stat-card-info">
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-value">{value}</div>
        {change && (
          <span className={`stat-card-change ${positive ? 'positive' : 'negative'}`}>
            {positive ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;

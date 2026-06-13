import React from 'react';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import './Header.css';

/**
 * Top header bar component.
 *
 * @param {Object} props
 * @param {Function} props.onMenuClick - Mobile menu toggle callback
 */
const Header = ({ onMenuClick }) => {
  return (
    <header className="header">
      <div className="header-left">
        {/* Mobile menu button */}
        <button className="header-menu-btn" onClick={onMenuClick} title="Mở menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Global search */}
        <div className="header-search">
          <Search size={16} className="header-search-icon" />
          <input type="text" placeholder="Tìm kiếm..." />
        </div>
      </div>

      <div className="header-right">
        {/* Theme toggle placeholder */}
        <button className="header-icon-btn" title="Chế độ sáng/tối">
          <Sun size={18} />
        </button>

        {/* Notifications */}
        <button className="header-icon-btn" title="Thông báo">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>

        {/* User avatar */}
        <div className="header-user" title="Admin">
          <div className="header-user-avatar">AD</div>
          <div className="header-user-info">
            <span className="header-user-name">Admin</span>
            <span className="header-user-role">Quản trị viên</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

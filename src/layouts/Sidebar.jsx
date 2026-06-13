import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Users,
  Tags,
  ShoppingCart,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
  ClipboardList,
} from 'lucide-react';
import { NAV_ITEMS } from '../utils/constants';
import './Sidebar.css';

/**
 * Sidebar navigation component.
 * Supports collapse/expand and mobile overlay.
 *
 * @param {Object} props
 * @param {boolean} props.collapsed - Whether the sidebar is collapsed
 * @param {Function} props.onToggle - Toggle collapse callback
 * @param {boolean} props.mobileOpen - Whether mobile sidebar is open
 * @param {Function} props.onMobileClose - Mobile close callback
 */
const Sidebar = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const location = useLocation();

  const iconMap = {
    LayoutDashboard: LayoutDashboard,
    Package: Package,
    Users: Users,
    Tags: Tags,
    ShoppingCart: ShoppingCart,
    BarChart3: BarChart3,
    Settings: Settings,
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'visible' : ''}`}
        onClick={onMobileClose}
      />

      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <ClipboardList size={20} />
          </div>
          <span className="sidebar-brand-text">VPP Manager</span>
          {!collapsed && (
            <button className="sidebar-toggle" onClick={onToggle} title="Thu gọn menu">
              <ChevronLeft size={16} />
            </button>
          )}
          {collapsed && (
            <button className="sidebar-toggle" onClick={onToggle} title="Mở rộng menu">
              <ChevronRight size={16} />
            </button>
          )}
          {/* Mobile close */}
          <button
            className="sidebar-toggle"
            onClick={onMobileClose}
            style={{ display: 'none' }}
            data-mobile-close
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Menu</div>
          {NAV_ITEMS.map((item) => {
            const IconComponent = iconMap[item.icon];
            const isActive = item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={onMobileClose}
              >
                {IconComponent && <IconComponent size={20} />}
                <span className="sidebar-link-label">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-link" style={{ cursor: 'default' }}>
            <Settings size={20} />
            <span className="sidebar-link-label">v1.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

import React from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Database } from 'lucide-react';

/**
 * Settings page - placeholder with settings sections.
 */
const SettingsPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Cài đặt</h1>
          <p className="page-subtitle">Quản lý cấu hình hệ thống</p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        {[
          { icon: <User size={20} />, title: 'Thông tin cá nhân', desc: 'Cập nhật thông tin tài khoản và mật khẩu' },
          { icon: <Bell size={20} />, title: 'Thông báo', desc: 'Cấu hình thông báo và cảnh báo' },
          { icon: <Shield size={20} />, title: 'Bảo mật', desc: 'Cấu hình bảo mật và phân quyền' },
          { icon: <Database size={20} />, title: 'Dữ liệu', desc: 'Sao lưu và khôi phục dữ liệu' },
        ].map((item, i) => (
          <div key={i} className="stat-card" style={{ cursor: 'pointer' }}>
            <div className="stat-card-icon" style={{ backgroundColor: '#f8f9fa', color: 'var(--text-secondary)' }}>
              {item.icon}
            </div>
            <div className="stat-card-info">
              <div className="stat-card-label" style={{ fontSize: '0.9375rem' }}>{item.title}</div>
              <div className="stat-card-value" style={{ fontSize: '0.8125rem', fontWeight: 400, color: 'var(--text-secondary)' }}>
                {item.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsPage;

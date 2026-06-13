import React from 'react';
import { BarChart3, FileText, Download } from 'lucide-react';

/**
 * Reports page - placeholder for now.
 */
const Reports = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Báo cáo</h1>
          <p className="page-subtitle">Báo cáo thống kê và phân tích</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>
            <FileText size={24} />
          </div>
          <div className="stat-card-info">
            <div className="stat-card-label">Báo cáo doanh thu</div>
            <div className="stat-card-value" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              Doanh thu theo tháng, quý, năm
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: '#ecfdf5', color: '#10b981' }}>
            <BarChart3 size={24} />
          </div>
          <div className="stat-card-info">
            <div className="stat-card-label">Báo cáo tồn kho</div>
            <div className="stat-card-value" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              Tình trạng xuất nhập tồn
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon" style={{ backgroundColor: '#fffbeb', color: '#f59e0b' }}>
            <Download size={24} />
          </div>
          <div className="stat-card-info">
            <div className="stat-card-label">Xuất báo cáo</div>
            <div className="stat-card-value" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              Xuất file Excel, PDF
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <div className="card-body">
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            <BarChart3 size={48} style={{ marginBottom: 12, opacity: 0.4 }} />
            <p style={{ fontSize: '1rem', fontWeight: 500, marginBottom: 8 }}>Tính năng đang phát triển</p>
            <p>Báo cáo chi tiết sẽ được cập nhật trong phiên bản tiếp theo.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

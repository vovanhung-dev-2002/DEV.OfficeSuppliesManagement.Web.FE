import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Users, ShoppingCart, DollarSign, AlertTriangle, Eye } from 'lucide-react';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import RevenueChart from '../components/charts/RevenueChart';
import OrderStatusChart from '../components/charts/OrderStatusChart';
import TopProductsChart from '../components/charts/TopProductsChart';
import products from '../data/products';
import customers from '../data/customers';
import orders from '../data/orders';
import { monthlyRevenueData, orderStatusData, topProductsData, recentOrdersData, lowStockAlertsData } from '../data/dashboard';
import { formatCurrency, formatDate } from '../utils/formatters';
import { ORDER_STATUS, PAYMENT_STATUS, PRODUCT_STATUS } from '../utils/constants';
import './Dashboard.css';

/**
 * Dashboard / Trang Tổng quan page.
 * Shows statistics, charts, recent orders, and low stock alerts.
 */
const Dashboard = () => {
  const navigate = useNavigate();

  // Compute summary statistics from mock data
  const totalProducts = products.length;
  const totalCustomers = customers.length;
  const totalOrders = orders.length;
  const monthlyRevenue = monthlyRevenueData[monthlyRevenueData.length - 1]?.revenue || 0;
  const lowStockCount = products.filter(p => p.status === 'low-stock' || p.status === 'out-of-stock').length;

  // Recent orders table columns
  const recentOrderColumns = [
    { key: 'id', label: 'Mã ĐH' },
    { key: 'customer', label: 'Khách hàng' },
    { key: 'date', label: 'Ngày tạo' },
    {
      key: 'total',
      label: 'Tổng tiền',
      render: (row) => formatCurrency(row.total),
    },
    {
      key: 'paymentStatus',
      label: 'TT Thanh toán',
      render: (row) => {
        const status = PAYMENT_STATUS[row.paymentStatus];
        return <Badge label={status.label} color={status.color} bgColor={status.bgColor} />;
      },
    },
    {
      key: 'orderStatus',
      label: 'TT Đơn hàng',
      render: (row) => {
        const status = ORDER_STATUS[row.orderStatus];
        return <Badge label={status.label} color={status.color} bgColor={status.bgColor} />;
      },
    },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (row) => (
        <div className="table-actions">
          <button
            className="table-action-btn view"
            title="Xem chi tiết"
            onClick={() => navigate(`/orders/${row.id}`)}
          >
            <Eye size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tổng quan</h1>
          <p className="page-subtitle">Bảng điều khiển quản lý văn phòng phẩm</p>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Statistics Cards */}
        <div className="stats-grid">
          <StatCard
            label="Tổng sản phẩm"
            value={totalProducts}
            icon={<Package size={24} />}
            iconBg="#eff6ff"
            iconColor="#3b82f6"
          />
          <StatCard
            label="Tổng khách hàng"
            value={totalCustomers}
            icon={<Users size={24} />}
            iconBg="#f5f3ff"
            iconColor="#8b5cf6"
          />
          <StatCard
            label="Tổng đơn hàng"
            value={totalOrders}
            icon={<ShoppingCart size={24} />}
            iconBg="#ecfdf5"
            iconColor="#10b981"
          />
          <StatCard
            label="Doanh thu tháng này"
            value={formatCurrency(monthlyRevenue)}
            icon={<DollarSign size={24} />}
            iconBg="#fffbeb"
            iconColor="#f59e0b"
          />
          <StatCard
            label="Sản phẩm sắp hết hàng"
            value={lowStockCount}
            icon={<AlertTriangle size={24} />}
            iconBg="#fef2f2"
            iconColor="#ef4444"
          />
        </div>

        {/* Charts */}
        <div className="charts-grid">
          <RevenueChart data={monthlyRevenueData} />
          <OrderStatusChart data={orderStatusData} />
        </div>

        <div className="charts-grid">
          <TopProductsChart data={topProductsData} />
        </div>

        {/* Bottom section: Recent orders + Low stock alerts */}
        <div className="dashboard-bottom">
          {/* Recent Orders Table */}
          <DataTable
            title="Đơn hàng gần đây"
            columns={recentOrderColumns}
            data={recentOrdersData}
          />

          {/* Low Stock Alerts */}
          <div className="low-stock-section">
            <div className="low-stock-header">
              <div className="low-stock-title">
                <AlertTriangle size={18} />
                <span>Sản phẩm tồn kho thấp</span>
              </div>
            </div>
            <div>
              {lowStockAlertsData.map((item) => (
                <div key={item.id} className="low-stock-item">
                  <div className="low-stock-item-info">
                    <span className="low-stock-item-name">{item.name}</span>
                    <span className="low-stock-item-category">{item.category}</span>
                  </div>
                  <span className="low-stock-item-stock">Còn {item.stock}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users } from 'lucide-react';
import customersData from '../data/customers';
import ordersData from '../data/orders';
import { CUSTOMER_TYPE } from '../utils/constants';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import { formatCurrency, formatDate } from '../utils/formatters';

/**
 * Customer detail page.
 */
const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const customer = customersData.find((c) => c.id === id);

  if (!customer) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <Users size={48} />
          <p>Không tìm thấy khách hàng</p>
          <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={() => navigate('/customers')}>Quay lại</button>
        </div>
      </div>
    );
  }

  const typeInfo = CUSTOMER_TYPE[customer.type];
  const customerOrders = ordersData.filter((o) => o.customerId === customer.id);

  const orderColumns = [
    { key: 'id', label: 'Mã ĐH' },
    { key: 'createdAt', label: 'Ngày tạo', render: (r) => formatDate(r.createdAt) },
    { key: 'totalAmount', label: 'Tổng tiền', render: (r) => formatCurrency(r.totalAmount) },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/customers')}>
            <ArrowLeft size={16} /> Quay lại
          </button>
          <div>
            <h1 className="page-title">{customer.name}</h1>
            <p className="page-subtitle">Mã khách hàng: {customer.id}</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 700, marginBottom: 24 }}>
        <div className="card-header"><h3 className="card-title">Thông tin khách hàng</h3></div>
        <div className="card-body">
          <div className="product-detail-grid">
            <div className="product-detail-field">
              <div className="product-detail-label">Mã khách hàng</div>
              <div className="product-detail-value">{customer.id}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Tên khách hàng</div>
              <div className="product-detail-value">{customer.name}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Số điện thoại</div>
              <div className="product-detail-value">{customer.phone}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Email</div>
              <div className="product-detail-value">{customer.email}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Địa chỉ</div>
              <div className="product-detail-value">{customer.address}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Loại khách hàng</div>
              <div className="product-detail-value">
                <Badge label={typeInfo.label} color={typeInfo.color} bgColor={typeInfo.bgColor} />
              </div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Tổng đơn hàng</div>
              <div className="product-detail-value">{customer.totalOrders}</div>
            </div>
          </div>
        </div>
      </div>

      <DataTable title="Đơn hàng của khách hàng" columns={orderColumns} data={customerOrders} />
    </div>
  );
};

export default CustomerDetail;

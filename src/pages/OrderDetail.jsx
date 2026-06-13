import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import ordersData, { getOrderById } from '../data/orders';
import customersData from '../data/customers';
import productsData from '../data/products';
import Badge from '../components/Badge';
import { formatCurrency, formatDate, formatDateTime } from '../utils/formatters';
import { ORDER_STATUS, PAYMENT_STATUS } from '../utils/constants';
import './Products.css';

/**
 * Order detail page showing order info and line items.
 */
const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const order = ordersData.find((o) => o.id === id);
  if (!order) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <ShoppingCart size={48} />
          <p>Không tìm thấy đơn hàng</p>
          <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={() => navigate('/orders')}>Quay lại</button>
        </div>
      </div>
    );
  }

  const customer = customersData.find((c) => c.id === order.customerId);
  const orderStatus = ORDER_STATUS[order.orderStatus];
  const paymentStatus = PAYMENT_STATUS[order.paymentStatus];

  const getProductName = (productId) => {
    const p = productsData.find((prod) => prod.id === productId);
    return p ? p.name : productId;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/orders')}>
            <ArrowLeft size={16} /> Quay lại
          </button>
          <div>
            <h1 className="page-title">Đơn hàng {order.id}</h1>
            <p className="page-subtitle">Ngày tạo: {formatDateTime(order.createdAt)}</p>
          </div>
        </div>
      </div>

      {/* Order info card */}
      <div className="card" style={{ maxWidth: 700, marginBottom: 24 }}>
        <div className="card-header"><h3 className="card-title">Thông tin đơn hàng</h3></div>
        <div className="card-body">
          <div className="product-detail-grid">
            <div className="product-detail-field">
              <div className="product-detail-label">Mã đơn hàng</div>
              <div className="product-detail-value">{order.id}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Khách hàng</div>
              <div className="product-detail-value">{customer ? customer.name : order.customerId}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Ngày tạo</div>
              <div className="product-detail-value">{formatDateTime(order.createdAt)}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Trạng thái đơn hàng</div>
              <div className="product-detail-value">
                <Badge label={orderStatus.label} color={orderStatus.color} bgColor={orderStatus.bgColor} />
              </div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Trạng thái thanh toán</div>
              <div className="product-detail-value">
                <Badge label={paymentStatus.label} color={paymentStatus.color} bgColor={paymentStatus.bgColor} />
              </div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Tổng tiền</div>
              <div className="product-detail-value" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                {formatCurrency(order.totalAmount)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order items table */}
      <div className="data-table-container">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-title">Danh sách sản phẩm</div>
        </div>
        <div className="data-table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Sản phẩm</th>
                <th>Số lượng</th>
                <th>Đơn giá</th>
                <th>Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{getProductName(item.productId)}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.unitPrice)}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(item.quantity * item.unitPrice)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: 'var(--bg-gray)' }}>
                <td colSpan={4} style={{ textAlign: 'right', fontWeight: 700, padding: '12px 16px' }}>
                  Tổng cộng:
                </td>
                <td style={{ fontWeight: 700, color: 'var(--primary)', padding: '12px 16px' }}>
                  {formatCurrency(order.totalAmount)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;

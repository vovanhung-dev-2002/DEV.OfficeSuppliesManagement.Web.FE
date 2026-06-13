import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Package } from 'lucide-react';
import productsData from '../data/products';
import categoriesData from '../data/categories';
import { formatCurrency } from '../utils/formatters';
import { PRODUCT_STATUS } from '../utils/constants';
import Badge from '../components/Badge';

/**
 * Product detail page.
 * Shows full product information.
 */
const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productsData.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <Package size={48} />
          <p>Không tìm thấy sản phẩm</p>
          <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={() => navigate('/products')}>
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  const category = categoriesData.find((c) => c.id === product.category);
  const status = PRODUCT_STATUS[product.status];

  return (
    <div className="page-container">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/products')}>
            <ArrowLeft size={16} />
            Quay lại
          </button>
          <div>
            <h1 className="page-title">{product.name}</h1>
            <p className="page-subtitle">Mã sản phẩm: {product.id}</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 700 }}>
        <div className="card-header">
          <h3 className="card-title">Thông tin sản phẩm</h3>
        </div>
        <div className="card-body">
          <div className="product-detail-grid">
            <div className="product-detail-field">
              <div className="product-detail-label">Mã sản phẩm</div>
              <div className="product-detail-value">{product.id}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Tên sản phẩm</div>
              <div className="product-detail-value">{product.name}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Loại sản phẩm</div>
              <div className="product-detail-value">{category ? category.name : 'N/A'}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Đơn vị tính</div>
              <div className="product-detail-value">{product.unit}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Giá nhập</div>
              <div className="product-detail-value">{formatCurrency(product.importPrice)}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Giá bán</div>
              <div className="product-detail-value">{formatCurrency(product.sellingPrice)}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Số lượng tồn kho</div>
              <div className="product-detail-value">{product.stock}</div>
            </div>
            <div className="product-detail-field">
              <div className="product-detail-label">Trạng thái</div>
              <div className="product-detail-value">
                <Badge label={status.label} color={status.color} bgColor={status.bgColor} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

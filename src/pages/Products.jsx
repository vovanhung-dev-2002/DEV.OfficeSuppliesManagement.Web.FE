import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Eye, Edit2, Trash2, Search } from 'lucide-react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import productsData, { getProductById } from '../data/products';
import categoriesData from '../data/categories';
import { formatCurrency } from '../utils/formatters';
import { PRODUCT_STATUS } from '../utils/constants';
import { filterBySearch, filterByField } from '../utils/helpers';
import './Products.css';

const ITEMS_PER_PAGE = 10;

/**
 * Products management page.
 * Displays product list with search, filter, CRUD operations.
 */
const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(productsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Sort categories for filter
  const categories = useMemo(() => categoriesData, []);

  // Filtered and paginated data
  const filteredProducts = useMemo(() => {
    let result = filterBySearch(products, searchQuery, ['id', 'name']);
    result = filterByField(result, 'category', categoryFilter);
    result = filterByField(result, 'status', statusFilter);
    return result;
  }, [products, searchQuery, categoryFilter, statusFilter]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // Handlers
  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleSave = (formData) => {
    if (editingProduct) {
      // Edit existing
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...p, ...formData } : p))
      );
    } else {
      // Add new
      const maxId = products.reduce((max, p) => {
        const num = parseInt(p.id.replace('SP', ''), 10);
        return num > max ? num : max;
      }, 0);
      const newProduct = {
        id: `SP${String(maxId + 1).padStart(3, '0')}`,
        ...formData,
      };
      setProducts((prev) => [...prev, newProduct]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  // Table columns
  const columns = [
    { key: 'id', label: 'Mã SP' },
    { key: 'name', label: 'Tên sản phẩm' },
    {
      key: 'category',
      label: 'Loại',
      render: (row) => {
        const cat = categories.find((c) => c.id === row.category);
        return cat ? cat.name : row.category;
      },
    },
    { key: 'unit', label: 'ĐVT', width: '60px' },
    {
      key: 'importPrice',
      label: 'Giá nhập',
      render: (row) => formatCurrency(row.importPrice),
    },
    {
      key: 'sellingPrice',
      label: 'Giá bán',
      render: (row) => formatCurrency(row.sellingPrice),
    },
    { key: 'stock', label: 'Tồn kho', width: '80px' },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => {
        const s = PRODUCT_STATUS[row.status];
        return <Badge label={s.label} color={s.color} bgColor={s.bgColor} />;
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
            onClick={() => navigate(`/products/${row.id}`)}
          >
            <Eye size={16} />
          </button>
          <button
            className="table-action-btn edit"
            title="Sửa"
            onClick={() => handleOpenEdit(row)}
          >
            <Edit2 size={16} />
          </button>
          <button
            className="table-action-btn delete"
            title="Xóa"
            onClick={() => setDeleteConfirm(row.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Văn phòng phẩm</h1>
          <p className="page-subtitle">Danh sách sản phẩm văn phòng phẩm</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          Thêm sản phẩm
        </button>
      </div>

      {/* Filter bar */}
      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 200, maxWidth: 320 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: 36 }}
            placeholder="Tìm kiếm theo tên hoặc mã..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
          />
        </div>
        <select
          className="form-select"
          value={categoryFilter}
          onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
        >
          <option value="all">Tất cả loại</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <select
          className="form-select"
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="in-stock">Còn hàng</option>
          <option value="low-stock">Sắp hết hàng</option>
          <option value="out-of-stock">Hết hàng</option>
        </select>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={paginatedProducts}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Add/Edit Modal */}
      <ProductFormModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        product={editingProduct}
        onSave={handleSave}
        categories={categories}
      />

      {/* Delete Confirm Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Xác nhận xóa"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)}>Hủy</button>
            <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Xóa</button>
          </>
        }
      >
        <p>Bạn có chắc chắn muốn xóa sản phẩm <strong>{deleteConfirm}</strong>?</p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 8 }}>
          Hành động này không thể hoàn tác.
        </p>
      </Modal>
    </div>
  );
};

/**
 * Product Add/Edit form modal.
 */
const ProductFormModal = ({ isOpen, onClose, product, onSave, categories }) => {
  const [form, setForm] = useState({
    name: '',
    category: 'CAT001',
    unit: 'Cái',
    importPrice: '',
    sellingPrice: '',
    stock: '',
    status: 'in-stock',
  });

  React.useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        category: product.category,
        unit: product.unit,
        importPrice: product.importPrice,
        sellingPrice: product.sellingPrice,
        stock: product.stock,
        status: product.status,
      });
    } else {
      setForm({
        name: '',
        category: 'CAT001',
        unit: 'Cái',
        importPrice: '',
        sellingPrice: '',
        stock: '',
        status: 'in-stock',
      });
    }
  }, [product, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      importPrice: Number(form.importPrice),
      sellingPrice: Number(form.sellingPrice),
      stock: Number(form.stock),
    });
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
      footer={
        <>
          <button className="btn btn-outline" onClick={onClose}>Hủy</button>
          <button className="btn btn-primary" form="product-form">Lưu</button>
        </>
      }
    >
      <form id="product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Tên sản phẩm *</label>
          <input className="form-input" required value={form.name} onChange={handleChange('name')} placeholder="Nhập tên sản phẩm" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Loại sản phẩm *</label>
            <select className="form-select" value={form.category} onChange={handleChange('category')}>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Đơn vị tính *</label>
            <select className="form-select" value={form.unit} onChange={handleChange('unit')}>
              <option value="Cái">Cái</option>
              <option value="Cây">Cây</option>
              <option value="Hộp">Hộp</option>
              <option value="Ram">Ram</option>
              <option value="Quyển">Quyển</option>
              <option value="Tập">Tập</option>
              <option value="Bộ">Bộ</option>
              <option value="Cuộn">Cuộn</option>
              <option value="Chai">Chai</option>
            </select>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Giá nhập *</label>
            <input className="form-input" type="number" required min="0" value={form.importPrice} onChange={handleChange('importPrice')} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Giá bán *</label>
            <input className="form-input" type="number" required min="0" value={form.sellingPrice} onChange={handleChange('sellingPrice')} placeholder="0" />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Số lượng tồn kho *</label>
            <input className="form-input" type="number" required min="0" value={form.stock} onChange={handleChange('stock')} placeholder="0" />
          </div>
          <div className="form-group">
            <label className="form-label">Trạng thái</label>
            <select className="form-select" value={form.status} onChange={handleChange('status')}>
              <option value="in-stock">Còn hàng</option>
              <option value="low-stock">Sắp hết hàng</option>
              <option value="out-of-stock">Hết hàng</option>
            </select>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default Products;

import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import categoriesData from '../data/categories';
import { CATEGORY_STATUS } from '../utils/constants';
import { filterBySearch, filterByField } from '../utils/helpers';
import './Products.css';

const ITEMS_PER_PAGE = 10;

/**
 * Categories management page.
 */
const Categories = () => {
  const [categories, setCategories] = useState(categoriesData);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = useMemo(() => {
    let result = filterBySearch(categories, searchQuery, ['id', 'name']);
    result = filterByField(result, 'status', statusFilter);
    return result;
  }, [categories, searchQuery, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleOpenAdd = () => { setEditingCategory(null); setModalOpen(true); };
  const handleOpenEdit = (c) => { setEditingCategory(c); setModalOpen(true); };
  const handleCloseModal = () => { setModalOpen(false); setEditingCategory(null); };

  const handleSave = (formData) => {
    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) => (c.id === editingCategory.id ? { ...c, ...formData } : c))
      );
    } else {
      const maxId = categories.reduce((max, c) => {
        const num = parseInt(c.id.replace('CAT', ''), 10);
        return num > max ? num : max;
      }, 0);
      setCategories((prev) => [...prev, {
        id: `CAT${String(maxId + 1).padStart(3, '0')}`,
        productCount: 0,
        ...formData,
      }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setDeleteConfirm(null);
  };

  const columns = [
    { key: 'id', label: 'Mã loại' },
    { key: 'name', label: 'Tên loại sản phẩm' },
    { key: 'description', label: 'Mô tả' },
    { key: 'productCount', label: 'SL sản phẩm' },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => {
        const s = CATEGORY_STATUS[row.status];
        return <Badge label={s.label} color={s.color} bgColor={s.bgColor} />;
      },
    },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (row) => (
        <div className="table-actions">
          <button className="table-action-btn edit" title="Sửa" onClick={() => handleOpenEdit(row)}>
            <Edit2 size={16} />
          </button>
          <button className="table-action-btn delete" title="Xóa" onClick={() => setDeleteConfirm(row.id)}>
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
          <h1 className="page-title">Quản lý Loại sản phẩm</h1>
          <p className="page-subtitle">Danh sách loại sản phẩm</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Thêm loại sản phẩm
        </button>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 200, maxWidth: 320 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input type="text" className="form-input" style={{ paddingLeft: 36 }}
            placeholder="Tìm kiếm loại sản phẩm..."
            value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
          />
        </div>
        <select className="form-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">Tất cả trạng thái</option>
          <option value="active">Đang sử dụng</option>
          <option value="inactive">Ngừng sử dụng</option>
        </select>
      </div>

      <DataTable columns={columns} data={paginated} page={page} totalPages={totalPages} onPageChange={setPage} />

      <CategoryFormModal isOpen={modalOpen} onClose={handleCloseModal} category={editingCategory} onSave={handleSave} />

      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Xác nhận xóa"
        footer={<>
          <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)}>Hủy</button>
          <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Xóa</button>
        </>}
      >
        <p>Bạn có chắc chắn muốn xóa loại sản phẩm <strong>{deleteConfirm}</strong>?</p>
      </Modal>
    </div>
  );
};

const CategoryFormModal = ({ isOpen, onClose, category, onSave }) => {
  const [form, setForm] = useState({ name: '', description: '', status: 'active' });

  React.useEffect(() => {
    if (category) {
      setForm({ name: category.name, description: category.description, status: category.status });
    } else {
      setForm({ name: '', description: '', status: 'active' });
    }
  }, [category, isOpen]);

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };
  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <Modal isOpen={isOpen} onClose={onClose}
      title={category ? 'Chỉnh sửa loại sản phẩm' : 'Thêm loại sản phẩm mới'}
      footer={<>
        <button className="btn btn-outline" onClick={onClose}>Hủy</button>
        <button className="btn btn-primary" form="cat-form">Lưu</button>
      </>}
    >
      <form id="cat-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Tên loại sản phẩm *</label>
          <input className="form-input" required value={form.name} onChange={handleChange('name')} placeholder="Nhập tên loại" />
        </div>
        <div className="form-group">
          <label className="form-label">Mô tả</label>
          <textarea className="form-textarea" value={form.description} onChange={handleChange('description')} placeholder="Nhập mô tả" />
        </div>
        <div className="form-group">
          <label className="form-label">Trạng thái</label>
          <select className="form-select" value={form.status} onChange={handleChange('status')}>
            <option value="active">Đang sử dụng</option>
            <option value="inactive">Ngừng sử dụng</option>
          </select>
        </div>
      </form>
    </Modal>
  );
};

export default Categories;

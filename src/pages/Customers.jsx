import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Eye, Edit2, Trash2, Search } from 'lucide-react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import customersData from '../data/customers';
import { CUSTOMER_TYPE } from '../utils/constants';
import { filterBySearch, filterByField } from '../utils/helpers';
import './Products.css'; // Reuse product detail grid styles

const ITEMS_PER_PAGE = 10;

/**
 * Customers management page.
 */
const Customers = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filteredCustomers = useMemo(() => {
    let result = filterBySearch(customers, searchQuery, ['id', 'name', 'phone', 'email']);
    result = filterByField(result, 'type', typeFilter);
    return result;
  }, [customers, searchQuery, typeFilter]);

  const totalPages = Math.ceil(filteredCustomers.length / ITEMS_PER_PAGE);
  const paginatedData = filteredCustomers.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleOpenAdd = () => { setEditingCustomer(null); setModalOpen(true); };
  const handleOpenEdit = (c) => { setEditingCustomer(c); setModalOpen(true); };
  const handleCloseModal = () => { setModalOpen(false); setEditingCustomer(null); };

  const handleSave = (formData) => {
    if (editingCustomer) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingCustomer.id ? { ...c, ...formData } : c))
      );
    } else {
      const maxId = customers.reduce((max, c) => {
        const num = parseInt(c.id.replace('KH', ''), 10);
        return num > max ? num : max;
      }, 0);
      const newCustomer = {
        id: `KH${String(maxId + 1).padStart(3, '0')}`,
        totalOrders: 0,
        ...formData,
      };
      setCustomers((prev) => [...prev, newCustomer]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    setDeleteConfirm(null);
  };

  const columns = [
    { key: 'id', label: 'Mã KH' },
    { key: 'name', label: 'Tên khách hàng' },
    { key: 'phone', label: 'Số điện thoại' },
    { key: 'email', label: 'Email' },
    {
      key: 'address',
      label: 'Địa chỉ',
      render: (row) => (
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', maxWidth: 200, display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={row.address}>
          {row.address}
        </span>
      ),
    },
    {
      key: 'type',
      label: 'Loại KH',
      render: (row) => {
        const t = CUSTOMER_TYPE[row.type];
        return <Badge label={t.label} color={t.color} bgColor={t.bgColor} />;
      },
    },
    { key: 'totalOrders', label: 'Tổng ĐH' },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (row) => (
        <div className="table-actions">
          <button className="table-action-btn view" title="Xem chi tiết" onClick={() => navigate(`/customers/${row.id}`)}>
            <Eye size={16} />
          </button>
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
          <h1 className="page-title">Quản lý Khách hàng</h1>
          <p className="page-subtitle">Danh sách khách hàng</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Thêm khách hàng
        </button>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 200, maxWidth: 320 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input type="text" className="form-input" style={{ paddingLeft: 36 }}
            placeholder="Tìm kiếm theo tên, mã, SĐT, email..."
            value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
          />
        </div>
        <select className="form-select" value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
          <option value="all">Tất cả loại</option>
          <option value="personal">Cá nhân</option>
          <option value="business">Doanh nghiệp</option>
          <option value="agent">Đại lý</option>
        </select>
      </div>

      <DataTable columns={columns} data={paginatedData} page={page} totalPages={totalPages} onPageChange={setPage} />

      <CustomerFormModal isOpen={modalOpen} onClose={handleCloseModal} customer={editingCustomer} onSave={handleSave} />

      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Xác nhận xóa"
        footer={<>
          <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)}>Hủy</button>
          <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Xóa</button>
        </>}
      >
        <p>Bạn có chắc chắn muốn xóa khách hàng <strong>{deleteConfirm}</strong>?</p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 8 }}>Hành động này không thể hoàn tác.</p>
      </Modal>
    </div>
  );
};

/**
 * Customer Add/Edit form modal.
 */
const CustomerFormModal = ({ isOpen, onClose, customer, onSave }) => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', type: 'personal' });

  React.useEffect(() => {
    if (customer) {
      setForm({ name: customer.name, phone: customer.phone, email: customer.email, address: customer.address, type: customer.type });
    } else {
      setForm({ name: '', phone: '', email: '', address: '', type: 'personal' });
    }
  }, [customer, isOpen]);

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };
  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <Modal isOpen={isOpen} onClose={onClose}
      title={customer ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng mới'}
      footer={<>
        <button className="btn btn-outline" onClick={onClose}>Hủy</button>
        <button className="btn btn-primary" form="customer-form">Lưu</button>
      </>}
    >
      <form id="customer-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Tên khách hàng *</label>
          <input className="form-input" required value={form.name} onChange={handleChange('name')} placeholder="Nhập tên" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Số điện thoại *</label>
            <input className="form-input" required value={form.phone} onChange={handleChange('phone')} placeholder="0901234567" />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={form.email} onChange={handleChange('email')} placeholder="email@example.com" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Địa chỉ</label>
          <input className="form-input" value={form.address} onChange={handleChange('address')} placeholder="Nhập địa chỉ" />
        </div>
        <div className="form-group">
          <label className="form-label">Loại khách hàng *</label>
          <select className="form-select" value={form.type} onChange={handleChange('type')}>
            <option value="personal">Cá nhân</option>
            <option value="business">Doanh nghiệp</option>
            <option value="agent">Đại lý</option>
          </select>
        </div>
      </form>
    </Modal>
  );
};

export default Customers;

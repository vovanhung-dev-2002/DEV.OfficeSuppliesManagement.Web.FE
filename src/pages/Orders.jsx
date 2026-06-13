import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Search } from 'lucide-react';
import DataTable from '../components/DataTable';
import Badge from '../components/Badge';
import ordersData from '../data/orders';
import customersData from '../data/customers';
import { formatCurrency, formatDate } from '../utils/formatters';
import { ORDER_STATUS, PAYMENT_STATUS } from '../utils/constants';
import { filterBySearch } from '../utils/helpers';

const ITEMS_PER_PAGE = 10;

/**
 * Orders management page with search and filters.
 */
const Orders = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);

  const getCustomerName = (id) => {
    const c = customersData.find((cust) => cust.id === id);
    return c ? c.name : id;
  };

  const filtered = useMemo(() => {
    let result = filterBySearch(ordersData, searchQuery, ['id']);

    // Also search by customer name
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((o) => {
        const cName = getCustomerName(o.customerId).toLowerCase();
        return cName.includes(q) || o.id.toLowerCase().includes(q);
      });
    }

    if (statusFilter !== 'all') result = result.filter((o) => o.orderStatus === statusFilter);
    if (paymentFilter !== 'all') result = result.filter((o) => o.paymentStatus === paymentFilter);

    if (dateFrom) {
      const from = new Date(dateFrom);
      result = result.filter((o) => new Date(o.createdAt) >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      result = result.filter((o) => new Date(o.createdAt) <= to);
    }

    // Sort by date descending
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return result;
  }, [searchQuery, statusFilter, paymentFilter, dateFrom, dateTo]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const columns = [
    { key: 'id', label: 'Mã ĐH' },
    {
      key: 'customer',
      label: 'Khách hàng',
      render: (row) => getCustomerName(row.customerId),
    },
    { key: 'createdAt', label: 'Ngày tạo', render: (row) => formatDate(row.createdAt) },
    { key: 'totalAmount', label: 'Tổng tiền', render: (row) => formatCurrency(row.totalAmount) },
    {
      key: 'paymentStatus',
      label: 'TT Thanh toán',
      render: (row) => {
        const s = PAYMENT_STATUS[row.paymentStatus];
        return <Badge label={s.label} color={s.color} bgColor={s.bgColor} />;
      },
    },
    {
      key: 'orderStatus',
      label: 'TT Đơn hàng',
      render: (row) => {
        const s = ORDER_STATUS[row.orderStatus];
        return <Badge label={s.label} color={s.color} bgColor={s.bgColor} />;
      },
    },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (row) => (
        <div className="table-actions">
          <button className="table-action-btn view" title="Xem chi tiết" onClick={() => navigate(`/orders/${row.id}`)}>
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
          <h1 className="page-title">Quản lý Đơn hàng</h1>
          <p className="page-subtitle">Danh sách đơn hàng</p>
        </div>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 200, maxWidth: 320 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input type="text" className="form-input" style={{ paddingLeft: 36 }}
            placeholder="Tìm kiếm mã ĐH hoặc tên KH..."
            value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
          />
        </div>
        <select className="form-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">Tất cả trạng thái ĐH</option>
          <option value="new">Mới tạo</option>
          <option value="processing">Đang xử lý</option>
          <option value="delivered">Đã giao</option>
          <option value="cancelled">Đã hủy</option>
        </select>
        <select className="form-select" value={paymentFilter} onChange={(e) => { setPaymentFilter(e.target.value); setPage(1); }}>
          <option value="all">Tất cả TT thanh toán</option>
          <option value="paid">Đã thanh toán</option>
          <option value="unpaid">Chưa thanh toán</option>
        </select>
        <input type="date" className="form-input" style={{ width: 160 }} value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} title="Từ ngày" />
        <input type="date" className="form-input" style={{ width: 160 }} value={dateTo} onChange={(e) => { setDateTo(e.target.value); setPage(1); }} title="Đến ngày" />
      </div>

      <DataTable columns={columns} data={paginated} page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default Orders;

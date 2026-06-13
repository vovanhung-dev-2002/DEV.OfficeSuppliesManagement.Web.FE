/**
 * Application constants.
 * Centralized labels and configuration values.
 */

// Product status labels and colors
export const PRODUCT_STATUS = {
  'in-stock': { label: 'Còn hàng', color: '#10b981', bgColor: '#ecfdf5' },
  'low-stock': { label: 'Sắp hết hàng', color: '#f59e0b', bgColor: '#fffbeb' },
  'out-of-stock': { label: 'Hết hàng', color: '#ef4444', bgColor: '#fef2f2' },
};

// Order status labels and colors
export const ORDER_STATUS = {
  new: { label: 'Mới tạo', color: '#3b82f6', bgColor: '#eff6ff' },
  processing: { label: 'Đang xử lý', color: '#f59e0b', bgColor: '#fffbeb' },
  delivered: { label: 'Đã giao', color: '#10b981', bgColor: '#ecfdf5' },
  cancelled: { label: 'Đã hủy', color: '#ef4444', bgColor: '#fef2f2' },
};

// Payment status labels and colors
export const PAYMENT_STATUS = {
  paid: { label: 'Đã thanh toán', color: '#10b981', bgColor: '#ecfdf5' },
  unpaid: { label: 'Chưa thanh toán', color: '#f59e0b', bgColor: '#fffbeb' },
};

// Customer type labels and colors
export const CUSTOMER_TYPE = {
  personal: { label: 'Cá nhân', color: '#3b82f6', bgColor: '#eff6ff' },
  business: { label: 'Doanh nghiệp', color: '#8b5cf6', bgColor: '#f5f3ff' },
  agent: { label: 'Đại lý', color: '#f59e0b', bgColor: '#fffbeb' },
};

// Category status
export const CATEGORY_STATUS = {
  active: { label: 'Đang sử dụng', color: '#10b981', bgColor: '#ecfdf5' },
  inactive: { label: 'Ngừng sử dụng', color: '#ef4444', bgColor: '#fef2f2' },
};

// Sidebar navigation items
export const NAV_ITEMS = [
  { path: '/', label: 'Tổng quan', icon: 'LayoutDashboard' },
  { path: '/products', label: 'Văn phòng phẩm', icon: 'Package' },
  { path: '/customers', label: 'Khách hàng', icon: 'Users' },
  { path: '/categories', label: 'Loại sản phẩm', icon: 'Tags' },
  { path: '/orders', label: 'Đơn hàng', icon: 'ShoppingCart' },
  { path: '/reports', label: 'Báo cáo', icon: 'BarChart3' },
  { path: '/settings', label: 'Cài đặt', icon: 'Settings' },
];

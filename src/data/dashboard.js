/**
 * Mock data for the Dashboard page.
 * Contains summary statistics and chart data.
 */

/**
 * Monthly revenue data for the current year.
 * Values are in VND.
 */
export const monthlyRevenueData = [
  { month: 'Tháng 1', revenue: 8500000 },
  { month: 'Tháng 2', revenue: 7200000 },
  { month: 'Tháng 3', revenue: 10500000 },
  { month: 'Tháng 4', revenue: 9800000 },
  { month: 'Tháng 5', revenue: 12300000 },
  { month: 'Tháng 6', revenue: 14500000 },
  { month: 'Tháng 7', revenue: 11200000 },
  { month: 'Tháng 8', revenue: 13400000 },
  { month: 'Tháng 9', revenue: 15800000 },
  { month: 'Tháng 10', revenue: 14200000 },
  { month: 'Tháng 11', revenue: 16700000 },
  { month: 'Tháng 12', revenue: 18900000 },
];

/**
 * Order status distribution for pie/bar chart.
 */
export const orderStatusData = [
  { name: 'Mới tạo', value: 5, color: '#3b82f6' },
  { name: 'Đang xử lý', value: 3, color: '#f59e0b' },
  { name: 'Đã giao', value: 9, color: '#10b981' },
  { name: 'Đã hủy', value: 2, color: '#ef4444' },
];

/**
 * Top selling products for chart display.
 */
export const topProductsData = [
  { name: 'Giấy in A4 Double A', quantity: 85 },
  { name: 'Bút bi Thiên Long', quantity: 240 },
  { name: 'Bút chì gỗ 2B', quantity: 82 },
  { name: 'Kẹp file bìa A4', quantity: 125 },
  { name: 'Giấy note vuông', quantity: 38 },
];

/**
 * Recent orders for the dashboard table.
 * Lightweight version with only display fields.
 */
export const recentOrdersData = [
  { id: 'DH018', customer: 'Đại lý VPP Sài Gòn', date: '12/06/2026', total: 890000, paymentStatus: 'unpaid', orderStatus: 'new' },
  { id: 'DH016', customer: 'Nguyễn Văn An', date: '11/06/2026', total: 280000, paymentStatus: 'unpaid', orderStatus: 'new' },
  { id: 'DH017', customer: 'Cty CP Đầu tư XYZ', date: '11/06/2026', total: 1675000, paymentStatus: 'unpaid', orderStatus: 'processing' },
  { id: 'DH001', customer: 'Cty TNHH ABC', date: '10/06/2026', total: 375000, paymentStatus: 'paid', orderStatus: 'delivered' },
  { id: 'DH002', customer: 'Nguyễn Văn An', date: '09/06/2026', total: 125000, paymentStatus: 'paid', orderStatus: 'delivered' },
];

/**
 * Low stock alerts for the dashboard.
 */
export const lowStockAlertsData = [
  { id: 'SP023', name: 'Bút xóa được Pilot FriXion', stock: 3, category: 'Bút & Viết' },
  { id: 'SP014', name: 'Kéo văn phòng Deli 17cm', stock: 5, category: 'Văn phòng phẩm khác' },
  { id: 'SP004', name: 'Bút dạ quang Stabilo màu vàng', stock: 15, category: 'Bút & Viết' },
  { id: 'SP010', name: 'Ghim bấm nhỏ 24/6', stock: 10, category: 'Văn phòng phẩm khác' },
];

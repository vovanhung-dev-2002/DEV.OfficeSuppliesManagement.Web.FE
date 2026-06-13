/**
 * Mock data for product categories.
 * All labels are in Vietnamese for UI display.
 */

const categories = [
  { id: 'CAT001', name: 'Giấy & Sổ', description: 'Giấy in, giấy note, sổ tay, vở', productCount: 12, status: 'active' },
  { id: 'CAT002', name: 'Bút & Viết', description: 'Bút bi, bút chì, bút dạ, bút lông', productCount: 18, status: 'active' },
  { id: 'CAT003', name: 'Hồ sơ & Lưu trữ', description: 'Bìa hồ sơ, kẹp file, hộp lưu trữ', productCount: 10, status: 'active' },
  { id: 'CAT004', name: 'Văn phòng phẩm khác', description: 'Kéo, băng dính, ghim, dập ghim', productCount: 8, status: 'active' },
  { id: 'CAT005', name: 'Thiết bị văn phòng', description: 'Máy tính, máy in, máy scan, máy hủy giấy', productCount: 5, status: 'active' },
  { id: 'CAT006', name: 'Mực & Toner', description: 'Mực in, toner, hộp mực', productCount: 7, status: 'active' },
  { id: 'CAT007', name: 'Đồ uống văn phòng', description: 'Cà phê, trà, nước suối', productCount: 4, status: 'inactive' },
];

export default categories;

/**
 * Get category name by ID.
 * @param {string} id - Category ID
 * @returns {string} Category name
 */
export const getCategoryName = (id) => {
  const cat = categories.find(c => c.id === id);
  return cat ? cat.name : 'Unknown';
};

/**
 * Get all active categories for filtering.
 * @returns {Array} Active categories
 */
export const getActiveCategories = () => {
  return categories.filter(c => c.status === 'active');
};

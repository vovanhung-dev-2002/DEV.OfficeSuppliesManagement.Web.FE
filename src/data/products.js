/**
 * Mock data for office supply products.
 * All labels are in Vietnamese for UI display.
 */

const products = [
  { id: 'SP001', name: 'Giấy in A4 Double A 70gsm', category: 'CAT001', unit: 'Ram', importPrice: 55000, sellingPrice: 75000, stock: 200, status: 'in-stock' },
  { id: 'SP002', name: 'Bút bi Thiên Long TL-027', category: 'CAT002', unit: 'Cây', importPrice: 3000, sellingPrice: 5000, stock: 500, status: 'in-stock' },
  { id: 'SP003', name: 'Sổ tay bìa cứng A5 200 trang', category: 'CAT001', unit: 'Quyển', importPrice: 25000, sellingPrice: 45000, stock: 80, status: 'in-stock' },
  { id: 'SP004', name: 'Bút dạ quang Stabilo màu vàng', category: 'CAT002', unit: 'Cây', importPrice: 8000, sellingPrice: 12000, stock: 15, status: 'low-stock' },
  { id: 'SP005', name: 'Kẹp file bìa A4 10mm', category: 'CAT003', unit: 'Cái', importPrice: 5000, sellingPrice: 8000, stock: 300, status: 'in-stock' },
  { id: 'SP006', name: 'Băng dính trong 3M 48mm x 50m', category: 'CAT004', unit: 'Cuộn', importPrice: 12000, sellingPrice: 18000, stock: 60, status: 'in-stock' },
  { id: 'SP007', name: 'Mực in Canon 725 đen', category: 'CAT006', unit: 'Hộp', importPrice: 180000, sellingPrice: 250000, stock: 0, status: 'out-of-stock' },
  { id: 'SP008', name: 'Bút chì gỗ 2B Thiên Long', category: 'CAT002', unit: 'Cây', importPrice: 2000, sellingPrice: 3500, stock: 400, status: 'in-stock' },
  { id: 'SP009', name: 'Hộp lưu trữ nhựa trong suốt A4', category: 'CAT003', unit: 'Hộp', importPrice: 35000, sellingPrice: 55000, stock: 40, status: 'in-stock' },
  { id: 'SP010', name: 'Ghim bấm nhỏ 24/6', category: 'CAT004', unit: 'Hộp', importPrice: 5000, sellingPrice: 8000, stock: 10, status: 'low-stock' },
  { id: 'SP011', name: 'Giấy note vuông 75x75mm', category: 'CAT001', unit: 'Tập', importPrice: 8000, sellingPrice: 15000, stock: 120, status: 'in-stock' },
  { id: 'SP012', name: 'Bút lông bảng đen dòng nước', category: 'CAT002', unit: 'Cây', importPrice: 6000, sellingPrice: 10000, stock: 90, status: 'in-stock' },
  { id: 'SP013', name: 'Máy tính Casio FX-580VN X', category: 'CAT005', unit: 'Cái', importPrice: 350000, sellingPrice: 480000, stock: 25, status: 'in-stock' },
  { id: 'SP014', name: 'Kéo văn phòng Deli 17cm', category: 'CAT004', unit: 'Cái', importPrice: 10000, sellingPrice: 18000, stock: 5, status: 'low-stock' },
  { id: 'SP015', name: 'Mực in Epson 003 đen', category: 'CAT006', unit: 'Chai', importPrice: 85000, sellingPrice: 120000, stock: 0, status: 'out-of-stock' },
  { id: 'SP016', name: 'Bìa hồ sơ thẻ cài A4', category: 'CAT003', unit: 'Cái', importPrice: 4000, sellingPrice: 7000, stock: 250, status: 'in-stock' },
  { id: 'SP017', name: 'Bút ký cao cấp mạ vàng', category: 'CAT002', unit: 'Cây', importPrice: 55000, sellingPrice: 95000, stock: 35, status: 'in-stock' },
  { id: 'SP018', name: 'Cà phê hòa tan G7 3in1 hộp 50 gói', category: 'CAT007', unit: 'Hộp', importPrice: 45000, sellingPrice: 65000, stock: 20, status: 'in-stock' },
  { id: 'SP019', name: 'Dập ghim Deli 100 tờ', category: 'CAT004', unit: 'Cái', importPrice: 45000, sellingPrice: 75000, stock: 30, status: 'in-stock' },
  { id: 'SP020', name: 'Thước kẻ nhựa dẻo 30cm', category: 'CAT004', unit: 'Cây', importPrice: 3000, sellingPrice: 6000, stock: 180, status: 'in-stock' },
  { id: 'SP021', name: 'Sổ tay bìa da A6', category: 'CAT001', unit: 'Quyển', importPrice: 35000, sellingPrice: 65000, stock: 50, status: 'in-stock' },
  { id: 'SP022', name: 'Máy hủy giấy Deli 20 tờ', category: 'CAT005', unit: 'Cái', importPrice: 1200000, sellingPrice: 1650000, stock: 8, status: 'in-stock' },
  { id: 'SP023', name: 'Bút xóa được Pilot FriXion', category: 'CAT002', unit: 'Cây', importPrice: 15000, sellingPrice: 25000, stock: 3, status: 'low-stock' },
  { id: 'SP024', name: 'Hồ sơ treo giá rẻ A4', category: 'CAT003', unit: 'Bộ', importPrice: 25000, sellingPrice: 42000, stock: 0, status: 'out-of-stock' },
  { id: 'SP025', name: 'Toner HP 85A đen', category: 'CAT006', unit: 'Hộp', importPrice: 450000, sellingPrice: 620000, stock: 12, status: 'in-stock' },
];

export default products;

/**
 * Get product by ID.
 * @param {string} id - Product ID
 * @returns {Object|undefined} Product object
 */
export const getProductById = (id) => {
  return products.find(p => p.id === id);
};

/**
 * Get products with low stock (stock > 0 and stock <= threshold).
 * @param {number} threshold - Low stock threshold (default: 10)
 * @returns {Array} Low stock products
 */
export const getLowStockProducts = (threshold = 10) => {
  return products.filter(p => p.stock > 0 && p.stock <= threshold);
};

/**
 * Get out of stock products.
 * @returns {Array} Out of stock products
 */
export const getOutOfStockProducts = () => {
  return products.filter(p => p.stock === 0);
};

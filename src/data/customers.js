/**
 * Mock data for customers.
 * All labels are in Vietnamese for UI display.
 */

const customers = [
  { id: 'KH001', name: 'Nguyễn Văn An', phone: '0901234567', email: 'nguyenvanan@email.com', address: '123 Nguyễn Huệ, Quận 1, TP.HCM', type: 'personal', totalOrders: 15 },
  { id: 'KH002', name: 'Công ty TNHH ABC', phone: '0289876543', email: 'info@abc.vn', address: '456 Lê Lợi, Quận 3, TP.HCM', type: 'business', totalOrders: 48 },
  { id: 'KH003', name: 'Trần Thị Bình', phone: '0912345678', email: 'tranthibinh@email.com', address: '789 Nguyễn Văn Cừ, Quận 5, TP.HCM', type: 'personal', totalOrders: 7 },
  { id: 'KH004', name: 'Đại lý Văn phòng phẩm Sài Gòn', phone: '0281234567', email: 'saigon@vanphongpham.vn', address: '321 Trần Hưng Đạo, Quận 1, TP.HCM', type: 'agent', totalOrders: 120 },
  { id: 'KH005', name: 'Lê Văn Cường', phone: '0934567890', email: 'levancuong@email.com', address: '555 Phan Xích Long, Phú Nhuận, TP.HCM', type: 'personal', totalOrders: 3 },
  { id: 'KH006', name: 'Công ty CP Đầu tư XYZ', phone: '0245678901', email: 'contact@xyz.vn', address: '123 Trần Duy Hưng, Cầu Giấy, Hà Nội', type: 'business', totalOrders: 25 },
  { id: 'KH007', name: 'Đại lý VPP Hà Nội', phone: '0246789012', email: 'hanoi@vpp.vn', address: '456 Giải Phóng, Hoàng Mai, Hà Nội', type: 'agent', totalOrders: 85 },
  { id: 'KH008', name: 'Phạm Thị Dung', phone: '0978901234', email: 'phamthidung@email.com', address: '789 Nguyễn Đình Chiểu, Hải Châu, Đà Nẵng', type: 'personal', totalOrders: 10 },
  { id: 'KH009', name: 'Công ty TNHH Sản xuất & TM Hưng Thịnh', phone: '0256789012', email: 'info@hungthinh.vn', address: '321 Nguyễn Văn Linh, Sơn Trà, Đà Nẵng', type: 'business', totalOrders: 32 },
  { id: 'KH010', name: 'Hoàng Văn Em', phone: '0967890123', email: 'hoangvanem@email.com', address: '555 Lê Duẩn, Thanh Khê, Đà Nẵng', type: 'personal', totalOrders: 2 },
  { id: 'KH011', name: 'Đại lý VPP Miền Tây', phone: '0293456789', email: 'mientay@vpp.vn', address: '123 Nguyễn Văn Cừ, Ninh Kiều, Cần Thơ', type: 'agent', totalOrders: 65 },
  { id: 'KH012', name: 'Công ty TNHH Dịch vụ TM Phương Nam', phone: '0285678901', email: 'phuongnam@email.com', address: '789 Nguyễn Trãi, Thanh Xuân, Hà Nội', type: 'business', totalOrders: 18 },
  { id: 'KH013', name: 'Võ Thị Phương', phone: '0945678901', email: 'vothiphuong@email.com', address: '456 Bạch Đằng, Hải Châu, Đà Nẵng', type: 'personal', totalOrders: 5 },
  { id: 'KH014', name: 'Công ty CP Thương mại Đông Dương', phone: '0243456789', email: 'info@dongduong.vn', address: '123 Nguyễn Chí Thanh, Đống Đa, Hà Nội', type: 'business', totalOrders: 40 },
  { id: 'KH015', name: 'Đại lý VPP An Khang', phone: '0289012345', email: 'ankhang@vpp.vn', address: '555 Hai Bà Trưng, Quận 3, TP.HCM', type: 'agent', totalOrders: 92 },
];

export default customers;

/**
 * Get customer by ID.
 * @param {string} id - Customer ID
 * @returns {Object|undefined} Customer object
 */
export const getCustomerById = (id) => {
  return customers.find(c => c.id === id);
};

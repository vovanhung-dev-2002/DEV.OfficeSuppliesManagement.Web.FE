/**
 * Mock data for orders.
 * All labels are in Vietnamese for UI display.
 */

const orders = [
  {
    id: 'DH001', customerId: 'KH002', createdAt: '2026-06-10T08:30:00', totalAmount: 375000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP001', quantity: 2, unitPrice: 75000 },
      { productId: 'SP002', quantity: 10, unitPrice: 5000 },
      { productId: 'SP006', quantity: 5, unitPrice: 18000 },
      { productId: 'SP008', quantity: 20, unitPrice: 3500 },
    ],
  },
  {
    id: 'DH002', customerId: 'KH001', createdAt: '2026-06-09T14:15:00', totalAmount: 125000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP003', quantity: 1, unitPrice: 45000 },
      { productId: 'SP011', quantity: 3, unitPrice: 15000 },
      { productId: 'SP016', quantity: 5, unitPrice: 7000 },
    ],
  },
  {
    id: 'DH003', customerId: 'KH004', createdAt: '2026-06-08T09:00:00', totalAmount: 2890000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP001', quantity: 20, unitPrice: 75000 },
      { productId: 'SP002', quantity: 50, unitPrice: 5000 },
      { productId: 'SP005', quantity: 30, unitPrice: 8000 },
      { productId: 'SP009', quantity: 10, unitPrice: 55000 },
      { productId: 'SP013', quantity: 2, unitPrice: 480000 },
    ],
  },
  {
    id: 'DH004', customerId: 'KH006', createdAt: '2026-06-07T16:45:00', totalAmount: 980000,
    paymentStatus: 'unpaid', orderStatus: 'processing',
    items: [
      { productId: 'SP025', quantity: 1, unitPrice: 620000 },
      { productId: 'SP007', quantity: 1, unitPrice: 250000 },
      { productId: 'SP012', quantity: 5, unitPrice: 10000 },
      { productId: 'SP020', quantity: 10, unitPrice: 6000 },
    ],
  },
  {
    id: 'DH005', customerId: 'KH003', createdAt: '2026-06-06T10:30:00', totalAmount: 65000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP004', quantity: 2, unitPrice: 12000 },
      { productId: 'SP010', quantity: 3, unitPrice: 8000 },
      { productId: 'SP014', quantity: 1, unitPrice: 18000 },
    ],
  },
  {
    id: 'DH006', customerId: 'KH007', createdAt: '2026-06-05T11:20:00', totalAmount: 1560000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP001', quantity: 10, unitPrice: 75000 },
      { productId: 'SP002', quantity: 100, unitPrice: 5000 },
      { productId: 'SP008', quantity: 60, unitPrice: 3500 },
      { productId: 'SP011', quantity: 20, unitPrice: 15000 },
      { productId: 'SP019', quantity: 3, unitPrice: 75000 },
    ],
  },
  {
    id: 'DH007', customerId: 'KH009', createdAt: '2026-06-04T08:00:00', totalAmount: 720000,
    paymentStatus: 'unpaid', orderStatus: 'new',
    items: [
      { productId: 'SP013', quantity: 1, unitPrice: 480000 },
      { productId: 'SP017', quantity: 2, unitPrice: 95000 },
      { productId: 'SP022', quantity: 1, unitPrice: 50000 },
    ],
  },
  {
    id: 'DH008', customerId: 'KH005', createdAt: '2026-06-03T15:30:00', totalAmount: 45000,
    paymentStatus: 'paid', orderStatus: 'cancelled',
    items: [
      { productId: 'SP020', quantity: 5, unitPrice: 6000 },
      { productId: 'SP008', quantity: 2, unitPrice: 3500 },
    ],
  },
  {
    id: 'DH009', customerId: 'KH011', createdAt: '2026-06-03T09:15:00', totalAmount: 2110000,
    paymentStatus: 'paid', orderStatus: 'processing',
    items: [
      { productId: 'SP001', quantity: 15, unitPrice: 75000 },
      { productId: 'SP002', quantity: 80, unitPrice: 5000 },
      { productId: 'SP005', quantity: 40, unitPrice: 8000 },
      { productId: 'SP009', quantity: 5, unitPrice: 55000 },
      { productId: 'SP021', quantity: 10, unitPrice: 65000 },
    ],
  },
  {
    id: 'DH010', customerId: 'KH012', createdAt: '2026-06-02T13:00:00', totalAmount: 560000,
    paymentStatus: 'unpaid', orderStatus: 'new',
    items: [
      { productId: 'SP025', quantity: 1, unitPrice: 620000 },
      { productId: 'SP018', quantity: 5, unitPrice: 65000 },
    ],
  },
  {
    id: 'DH011', customerId: 'KH008', createdAt: '2026-06-01T10:00:00', totalAmount: 175000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP003', quantity: 2, unitPrice: 45000 },
      { productId: 'SP011', quantity: 3, unitPrice: 15000 },
      { productId: 'SP016', quantity: 5, unitPrice: 7000 },
      { productId: 'SP021', quantity: 1, unitPrice: 65000 },
    ],
  },
  {
    id: 'DH012', customerId: 'KH015', createdAt: '2026-05-30T08:45:00', totalAmount: 4500000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP001', quantity: 30, unitPrice: 75000 },
      { productId: 'SP002', quantity: 100, unitPrice: 5000 },
      { productId: 'SP005', quantity: 50, unitPrice: 8000 },
      { productId: 'SP009', quantity: 15, unitPrice: 55000 },
      { productId: 'SP025', quantity: 2, unitPrice: 620000 },
    ],
  },
  {
    id: 'DH013', customerId: 'KH014', createdAt: '2026-05-28T14:30:00', totalAmount: 2450000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP013', quantity: 3, unitPrice: 480000 },
      { productId: 'SP022', quantity: 1, unitPrice: 1650000 },
      { productId: 'SP020', quantity: 10, unitPrice: 6000 },
    ],
  },
  {
    id: 'DH014', customerId: 'KH010', createdAt: '2026-05-25T11:00:00', totalAmount: 85000,
    paymentStatus: 'unpaid', orderStatus: 'cancelled',
    items: [
      { productId: 'SP004', quantity: 3, unitPrice: 12000 },
      { productId: 'SP010', quantity: 2, unitPrice: 8000 },
      { productId: 'SP014', quantity: 1, unitPrice: 18000 },
    ],
  },
  {
    id: 'DH015', customerId: 'KH013', createdAt: '2026-05-22T09:30:00', totalAmount: 250000,
    paymentStatus: 'paid', orderStatus: 'delivered',
    items: [
      { productId: 'SP017', quantity: 2, unitPrice: 95000 },
      { productId: 'SP021', quantity: 1, unitPrice: 65000 },
    ],
  },
  {
    id: 'DH016', customerId: 'KH001', createdAt: '2026-06-11T16:00:00', totalAmount: 280000,
    paymentStatus: 'unpaid', orderStatus: 'new',
    items: [
      { productId: 'SP019', quantity: 2, unitPrice: 75000 },
      { productId: 'SP020', quantity: 5, unitPrice: 6000 },
      { productId: 'SP011', quantity: 5, unitPrice: 15000 },
      { productId: 'SP016', quantity: 5, unitPrice: 7000 },
    ],
  },
  {
    id: 'DH017', customerId: 'KH006', createdAt: '2026-06-11T10:30:00', totalAmount: 1675000,
    paymentStatus: 'unpaid', orderStatus: 'processing',
    items: [
      { productId: 'SP025', quantity: 2, unitPrice: 620000 },
      { productId: 'SP007', quantity: 1, unitPrice: 250000 },
      { productId: 'SP012', quantity: 10, unitPrice: 10000 },
      { productId: 'SP001', quantity: 5, unitPrice: 75000 },
    ],
  },
  {
    id: 'DH018', customerId: 'KH004', createdAt: '2026-06-12T08:00:00', totalAmount: 890000,
    paymentStatus: 'unpaid', orderStatus: 'new',
    items: [
      { productId: 'SP003', quantity: 5, unitPrice: 45000 },
      { productId: 'SP009', quantity: 3, unitPrice: 55000 },
      { productId: 'SP021', quantity: 4, unitPrice: 65000 },
      { productId: 'SP019', quantity: 2, unitPrice: 75000 },
    ],
  },
];

export default orders;

/**
 * Get order by ID.
 * @param {string} id - Order ID
 * @returns {Object|undefined} Order object
 */
export const getOrderById = (id) => {
  return orders.find(o => o.id === id);
};

/**
 * Get orders for a specific customer.
 * @param {string} customerId - Customer ID
 * @returns {Array} Customer's orders
 */
export const getOrdersByCustomer = (customerId) => {
  return orders.filter(o => o.customerId === customerId);
};

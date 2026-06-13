# Quản Lý Văn Phòng Phẩm (Office Supplies Management)

Hệ thống quản lý văn phòng phẩm cho doanh nghiệp vừa và nhỏ. Giao diện web được xây dựng bằng ReactJS + Vite với mock data, chưa kết nối backend.

## Tính năng chính

- **Tổng quan Dashboard**: Thống kê nhanh, biểu đồ doanh thu, đơn hàng theo trạng thái, top sản phẩm bán chạy, cảnh báo tồn kho
- **Quản lý sản phẩm**: CRUD, tìm kiếm, lọc theo loại và trạng thái
- **Quản lý khách hàng**: CRUD, phân loại Cá nhân/Doanh nghiệp/Đại lý
- **Quản lý loại sản phẩm**: CRUD, quản lý danh mục
- **Quản lý đơn hàng**: Danh sách, lọc theo trạng thái, ngày, xem chi tiết đơn hàng
- **Báo cáo & Cài đặt**: Giao diện placeholder sẵn sàng mở rộng

## Công nghệ sử dụng

- **React 18** + **Vite** (Frontend framework)
- **React Router v6** (Điều hướng)
- **Lucide React** (Icon)
- **Recharts** (Biểu đồ)
- **CSS Variables** (Theme / thiết kế hệ thống)

## Cấu trúc thư mục

```
src/
├── components/        # Components dùng chung
│   ├── charts/        # Biểu đồ (Revenue, OrderStatus, TopProducts)
│   ├── Badge.jsx      # Badge trạng thái
│   ├── DataTable.jsx  # Bảng dữ liệu có phân trang
│   ├── Modal.jsx      # Modal dialog
│   └── StatCard.jsx   # Thẻ thống kê
├── data/              # Mock data
│   ├── categories.js  # Loại sản phẩm
│   ├── customers.js   # Khách hàng
│   ├── dashboard.js   # Dữ liệu dashboard
│   ├── orders.js      # Đơn hàng
│   └── products.js    # Sản phẩm
├── layouts/           # Layout chính
│   ├── Header.jsx     # Thanh header
│   ├── MainLayout.jsx # Layout tổng thể
│   └── Sidebar.jsx    # Sidebar menu
├── pages/             # Các trang
│   ├── Dashboard.jsx
│   ├── Products.jsx / ProductDetail.jsx
│   ├── Customers.jsx / CustomerDetail.jsx
│   ├── Categories.jsx
│   ├── Orders.jsx / OrderDetail.jsx
│   ├── Reports.jsx
│   └── Settings.jsx
├── utils/             # Tiện ích
│   ├── constants.js   # Hằng số, labels, menu items
│   ├── formatters.js  # Format tiền tệ, ngày tháng
│   └── helpers.js     # Hàm filter, search, generate ID
├── App.jsx            # Root component + routes
├── main.jsx           # Entry point
└── index.css          # Global styles + CSS variables
```

## Cài đặt và chạy

### Yêu cầu

- Node.js >= 18
- npm >= 9

### Các bước

```bash
# 1. Clone hoặc giải nén project
cd office-supplies-management-web-fe

# 2. Cài đặt dependencies
npm install

# 3. Chạy ở môi trường development
npm run dev

# 4. Mở trình duyệt tại http://localhost:3000
```

### Build cho production

```bash
npm run build
npm run preview
```

## Thiết kế

- **Màu chủ đạo**: Xanh navy (#1e3a5f) kết hợp xanh dương (#3b82f6)
- **Layout**: Sidebar trái + Header trên + Content chính
- **Responsive**: Hỗ trợ desktop (1200px+), tablet (768px+), mobile (<768px)
- **Sidebar**: Collapse/Expand, mobile overlay

## Mở rộng

Để kết nối API thật:

1. Tạo service layer trong `src/services/`
2. Thay thế import từ `src/data/*` bằng các API calls
3. Cấu hình base URL trong file `.env`

## License

MIT

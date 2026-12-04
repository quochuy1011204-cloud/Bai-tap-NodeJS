# Bài tập 02 - Quản lý sản phẩm MENSTYLE

## 1. Giới thiệu

Đây là bài thực hành NodeJS sử dụng Express để xây dựng ứng dụng quản lý và hiển thị sản phẩm thời trang nam MENSTYLE.

Ứng dụng có 12 sản phẩm, hỗ trợ xem danh sách, xem chi tiết, tìm kiếm và lọc sản phẩm theo giá.

## 2. Các chức năng

- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá tối đa.
- Thông báo khi không tìm thấy sản phẩm.
- Có nút mua hàng và trang xác nhận mua hàng.

## 3. Chạy chương trình trên máy cá nhân

**Bước 1:** Mở thư mục Bt02 bằng CMD.

**Bước 2:** Cài đặt Express:

```bash
npm install express
```

**Bước 3:** Chạy chương trình:

```bash
node app.js
```

**Bước 4:** Mở trình duyệt:

```text
http://localhost:3000/products
```

## 4. Các đường dẫn chức năng

- Danh sách: `/products`
- Chi tiết: `/products/1`
- Tìm kiếm: `/search?name=áo`
- Lọc giá: `/filter?maxPrice=300000`

## 5. Hình ảnh kết quả

### Giao diện danh sách sản phẩm
![Danh sách sản phẩm](images/products.png)

### Giao diện chi tiết sản phẩm
![Chi tiết sản phẩm](images/detail.png)

### Kết quả tìm kiếm
![Tìm kiếm](images/search.png)

### Kết quả lọc giá
![Lọc giá](images/filter.png)

### Kết quả mua hàng
![Mua hàng](images/buy.png)

## 6. Triển khai trên Free Host

- Nền tảng triển khai: [Ghi tên nền tảng]
- Link ứng dụng: [Dán đường dẫn sau khi triển khai thành công]

## 7. Kết luận

Qua bài thực hành, em đã hiểu cách sử dụng Express để tạo các route, xử lý dữ liệu sản phẩm, tìm kiếm, lọc giá và hiển thị nội dung trên trình duyệt.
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
<img width="1480" height="757" alt="image" src="https://github.com/user-attachments/assets/82dd5392-3fbf-4b75-be31-427bd3069b38" />


### Giao diện chi tiết sản phẩm
<img width="1414" height="635" alt="image" src="https://github.com/user-attachments/assets/f7515451-6a18-41d4-acfd-dc2dc6825b6b" />


### Kết quả tìm kiếm
<img width="1533" height="699" alt="image" src="https://github.com/user-attachments/assets/d6ff26fc-c9b8-4ece-ad67-f8887344e073" />



### Kết quả mua hàng
<img width="1056" height="667" alt="image" src="https://github.com/user-attachments/assets/f88fedc3-3424-4200-ab61-e02a3da26b7a" />




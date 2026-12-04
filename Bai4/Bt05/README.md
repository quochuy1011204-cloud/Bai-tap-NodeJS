# Bài 05: Xây dựng website quản lý thư viện

## 1. Giới thiệu

Đây là bài thực hành xây dựng website quản lý thư viện bằng Node.js và Express.

Website giúp người dùng quản lý thông tin sách, tìm kiếm, thêm, chỉnh sửa và xóa sách.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- Pug Template Engine
- HTML, CSS
- JavaScript

## 3. Các chức năng chính

- Hiển thị danh sách ít nhất 10 cuốn sách.
- Xem thông tin chi tiết của sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Tìm kiếm sách theo tên.
- Kiểm tra dữ liệu nhập vào.
- Ghi nhật ký hoạt động bằng Middleware.
- Xử lý lỗi và trang không tồn tại.

## 4. Cấu trúc thư mục

```text
Bt05/
├── app.js
├── package.json
├── models/
│   └── Book.js
├── controllers/
│   └── bookController.js
├── routes/
│   └── bookRoutes.js
├── views/
│   ├── layout.pug
│   ├── index.pug
│   ├── detail.pug
│   └── form.pug
└── public/
    └── style.css
```

## 5. Hướng dẫn chạy chương trình

**Bước 1:** Mở thư mục Bt05 bằng CMD.

**Bước 2:** Cài đặt thư viện:

```bash
npm install
```

**Bước 3:** Chạy chương trình:

```bash
node app.js
```

**Bước 4:** Mở trình duyệt:

```text
http://localhost:3000
```

## 6. Hình ảnh giao diện

### Trang chủ – Danh sách sách
<img width="1281" height="763" alt="image" src="https://github.com/user-attachments/assets/2aa44401-9be2-4b3f-8096-a75cf94b621c" />


### Trang chi tiết sách

<img width="1008" height="595" alt="image" src="https://github.com/user-attachments/assets/6c07cbd8-103e-4ce8-b08d-abf6a163ff1e" />


### Trang chỉnh sửa sách

<img width="827" height="611" alt="image" src="https://github.com/user-attachments/assets/9009dd60-76f4-4fa2-abcf-3fabca9dcb6b" />


## 7. Kiểm thử và cải thiện

Em đã kiểm tra các chức năng hiển thị, tìm kiếm, thêm, sửa và xóa sách. Em cũng kiểm tra việc nhập dữ liệu để hạn chế thông tin không hợp lệ.

Sau khi nhờ các bạn sử dụng thử, em sẽ ghi nhận góp ý và điều chỉnh giao diện, chức năng cho phù hợp hơn.

## 8. Triển khai website

Website có thể triển khai miễn phí bằng Render.

- Đưa mã nguồn lên GitHub.
- Tạo Web Service trên Render.
- Build Command: `npm install`
- Start Command: `npm start`

**Link website sau khi triển khai:**  

https://bai-tap-nodejs-1.onrender.com


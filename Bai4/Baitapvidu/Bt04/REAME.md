# Bài 03: Xây dựng hệ thống giám sát truy cập

## 1. Giới thiệu
Bài thực hành xây dựng website giám sát truy cập bằng Node.js và Express.

Ứng dụng có các chức năng:
- Trang chủ.
- Trang tin tức.
- Trang quản trị có mã truy cập.
- Trang thống kê lượt truy cập.
- Ghi lại thời gian, phương thức HTTP và đường dẫn truy cập.
- Kiểm tra các trạng thái HTTP 200, 403, 404.

## 2. Các bước thực hiện trên máy cá nhân (localhost)

### Bước 1: Mở thư mục bài tập
```cmd
cd /d C:\CD-CNTT18A\Bt03
```

### Bước 2: Cài đặt Express
```cmd
npm install express
```

### Bước 3: Chạy chương trình
```cmd
node app.js
```

### Bước 4: Mở trình duyệt
Truy cập: http://localhost:3000

### Bước 5: Kiểm tra kết quả

- Trang chủ: http://localhost:3000
- Trang tin tức: http://localhost:3000/news
- Trang quản trị: http://localhost:3000/admin
- Trang thống kê: http://localhost:3000/stats

Mã truy cập quản trị: `1234`

### Bước 6: Kiểm tra trạng thái HTTP

- HTTP 200: Truy cập trang hợp lệ.
- HTTP 403: Nhập sai mã truy cập quản trị.
- HTTP 404: Truy cập đường dẫn không tồn tại, ví dụ `/abc`.

### Hình ảnh minh chứng

**Ảnh 1: Giao diện trang chủ**

![Trang chủ](images/home.png)

**Ảnh 2: Giao diện trang tin tức**

![Trang tin tức](images/news.png)

**Ảnh 3: Trang quản trị**

![Trang quản trị](images/admin.png)

**Ảnh 4: Trang thống kê truy cập**

![Trang thống kê](images/stats.png)

**Ảnh 5: Kiểm tra trạng thái HTTP 200**

![HTTP 200](images/status-200.png)

**Ảnh 6: Kiểm tra trạng thái HTTP 403**

![HTTP 403](images/status-403.png)

**Ảnh 7: Kiểm tra trạng thái HTTP 404**

![HTTP 404](images/status-404.png)

## 3. Triển khai trên Free Host

Sử dụng Render để triển khai ứng dụng Node.js.

Các bước thực hiện:

1. Đưa mã nguồn Bt03 lên GitHub.
2. Đăng nhập Render.
3. Chọn tạo Web Service mới.
4. Kết nối với repository chứa bài Bt03.
5. Chọn môi trường Node.
6. Build Command: `npm install`
7. Start Command: `node app.js`
8. Nhấn Deploy để triển khai ứng dụng.
9. Kiểm tra ứng dụng bằng đường link Render cung cấp.
10. Mở Server Logs để theo dõi hoạt động và lượt truy cập.

### Đường link ứng dụng đã triển khai

**Link:** [Dán đường link Render sau khi triển khai thành công tại đây]

## 4. Kết luận

Qua bài thực hành, em đã xây dựng được ứng dụng giám sát truy cập bằng Node.js và Express. Em đã thực hiện ghi log, đếm lượt truy cập, kiểm soát quyền truy cập trang quản trị và xử lý các trạng thái HTTP 200, 403, 404. Ngoài ra, em đã tìm hiểu cách triển khai ứng dụng lên hosting miễn phí và theo dõi Server Logs.
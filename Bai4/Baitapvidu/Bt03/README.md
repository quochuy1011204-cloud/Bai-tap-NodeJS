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

<img width="1375" height="714" alt="image" src="https://github.com/user-attachments/assets/589a4e20-f6aa-465f-acbb-ccceb04abfc8" />


**Ảnh 2: Giao diện trang tin tức**

<img width="1414" height="700" alt="image" src="https://github.com/user-attachments/assets/d1b4d1e1-132d-4f5f-ba06-ef5c0a9cb459" />


**Ảnh 3: Trang quản trị**
<img width="1351" height="567" alt="image" src="https://github.com/user-attachments/assets/dcd1f6e1-ebda-4876-9329-f19f89c27629" />


**Ảnh 4: Trang thống kê truy cập**

<img width="1238" height="791" alt="image" src="https://github.com/user-attachments/assets/b1dc1648-ca98-4f83-9575-957192985c47" />


**Ảnh 5: Kiểm tra trạng thái HTTP 200**

<img width="412" height="243" alt="image" src="https://github.com/user-attachments/assets/990b3ad6-bec5-4650-8cbe-ee823d063e0f" />


**Ảnh 6: Kiểm tra trạng thái HTTP 403**
<img width="1066" height="603" alt="image" src="https://github.com/user-attachments/assets/9cffe26a-f4bb-4a92-9a00-5724c29c6cbf" />



**Ảnh 7: Kiểm tra trạng thái HTTP 404**

<img width="1278" height="823" alt="image" src="https://github.com/user-attachments/assets/2fb88e78-d6fa-41df-bdc9-9405ef823409" />





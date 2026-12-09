# QUẢN LÝ CÔNG VIỆC CÁ NHÂN – RESTful API

## 1. Giới thiệu

Xây dựng RESTful API quản lý công việc cá nhân bằng Node.js, Express.js và MongoDB.

Ứng dụng hỗ trợ thêm, xem, cập nhật, xóa và lọc danh sách công việc.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman

## 3. Cấu trúc thư mục

```text
QuanlyCV/
├── config/
│   └── db.js
├── models/
│   └── Task.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── screenshots/
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Các chức năng API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành |
| GET | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao |

## 5. Dữ liệu công việc

Mỗi công việc gồm các thuộc tính:

- `title`: Tiêu đề công việc.
- `description`: Mô tả công việc.
- `deadline`: Thời hạn hoàn thành.
- `priority`: Mức độ ưu tiên (low, medium, high).
- `status`: Trạng thái (pending, in-progress, completed).

## 6. Hướng dẫn chạy chương trình

### Bước 1: Cài đặt thư viện

```bash
npm install
```

### Bước 2: Cấu hình file .env

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/QuanLyCV
```

### Bước 3: Khởi động server

```bash
npm run dev
```

Địa chỉ API:

```text
http://localhost:3000
```
 link ứng dụng đã triển khai thành công.
 
  https://bai-tap-nodejs-2.onrender.com

## 7. Kết quả kiểm thử Postman

### 7.1. Lấy danh sách công việc

<img width="686" height="279" alt="image" src="https://github.com/user-attachments/assets/4c2012e0-fa84-423e-ae4c-40d23e992ca6" />


### 7.2. Xem chi tiết công việc

<img width="678" height="370" alt="image" src="https://github.com/user-attachments/assets/93c13ea7-bb78-492b-98a2-52f17b7a1e95" />


### 7.3. Thêm công việc

<img width="601" height="344" alt="image" src="https://github.com/user-attachments/assets/2b794c01-ee50-4ae8-9a81-ed1751ab3c0f" />


### 7.4. Cập nhật công việc

<img width="847" height="424" alt="image" src="https://github.com/user-attachments/assets/6791cde5-0c2b-4901-b902-20d1882bc0f4" />


### 7.5. Xóa công việc

<img width="792" height="345" alt="image" src="https://github.com/user-attachments/assets/51fb7f05-dd6d-4d79-a51a-1256a7ff72d4" />

<img width="868" height="351" alt="image" src="https://github.com/user-attachments/assets/1b0896ff-7b0c-41cb-85a6-61b0d8dc75ea" />
<img width="933" height="411" alt="image" src="https://github.com/user-attachments/assets/a7816b63-7fae-4d21-8df8-e5ae927f435c" />



## 8. Kết quả trên MongoDB
<img width="902" height="511" alt="image" src="https://github.com/user-attachments/assets/10e18048-81f4-4fa5-9897-730ddc87d39d" />

## 9. Kết luận

Đã xây dựng và kiểm thử thành công RESTful API quản lý công việc cá nhân với Node.js, Express.js và MongoDB.

Các chức năng thêm, xem, cập nhật, xóa và lọc công việc hoạt động đúng theo yêu cầu.

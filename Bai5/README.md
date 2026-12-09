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

## 7. Kết quả kiểm thử Postman

### 7.1. Lấy danh sách công việc

![GET Tasks](screenshots/get-tasks.png)

### 7.2. Xem chi tiết công việc

![GET Task Detail](screenshots/get-task-detail.png)

### 7.3. Thêm công việc

![POST Task](screenshots/post-task.png)

### 7.4. Cập nhật công việc

![PUT Task](screenshots/put-task.png)

### 7.5. Xóa công việc

![DELETE Task](screenshots/delete-task.png)

### 7.6. Lọc công việc đã hoàn thành

![Filter Completed](screenshots/filter-completed.png)

### 7.7. Lọc công việc ưu tiên cao

![Filter High](screenshots/filter-high.png)

## 8. Kết quả trên MongoDB

Dữ liệu công việc được lưu trữ trong database `QuanLyCV`, collection `tasks`.

![MongoDB Tasks](screenshots/mongodb-tasks.png)

## 9. Kết luận

Đã xây dựng và kiểm thử thành công RESTful API quản lý công việc cá nhân với Node.js, Express.js và MongoDB.

Các chức năng thêm, xem, cập nhật, xóa và lọc công việc hoạt động đúng theo yêu cầu.


require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware đọc dữ liệu JSON
app.use(express.json());

// Ghi nhật ký hoạt động
app.use((req, res, next) => {
  console.log(
    `${new Date().toLocaleString('vi-VN')} - ${req.method} ${req.url}`
  );
  next();
});

// API quản lý công việc
app.use('/api/tasks', taskRoutes);

// Trang kiểm tra API
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RESTful API quản lý công việc cá nhân đang hoạt động!'
  });
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy đường dẫn API!'
  });
});

// Middleware xử lý lỗi chung
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ!'
  });
});

// Kết nối MongoDB rồi mới khởi động server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
  });
};

startServer();

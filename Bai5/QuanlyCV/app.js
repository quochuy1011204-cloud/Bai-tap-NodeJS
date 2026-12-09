
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());


app.use((req, res, next) => {
  console.log(
    `${new Date().toLocaleString('vi-VN')} - ${req.method} ${req.url}`
  );
  next();
});


app.use('/api/tasks', taskRoutes);

// Trang kiểm tra API
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RESTful API quản lý công việc cá nhân đang hoạt động!'
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy đường dẫn API!'
  });
});


app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ!'
  });
});


const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
  });
};

startServer();

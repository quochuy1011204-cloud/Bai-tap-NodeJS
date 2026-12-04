
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Ghi nhật ký hoạt động
app.use((req, res, next) => {
  console.log(
    `${new Date().toLocaleString('vi-VN')} - ${req.method} ${req.url}`
  );
  next();
});

// Routes
const bookRoutes = require('./routes/bookRoutes');
app.use('/', bookRoutes);

// Xử lý trang không tồn tại
app.use((req, res) => {
  res.status(404).send('Không tìm thấy trang yêu cầu!');
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Hệ thống đang gặp lỗi!');
});

app.listen(PORT, () => {
  console.log(`Thư viện đang chạy tại http://localhost:${PORT}`);
});

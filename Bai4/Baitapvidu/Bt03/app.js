
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ACCESS_CODE = '1234';

let requestCount = 0;
let logs = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi nhật ký và đếm lượt truy cập
app.use((req, res, next) => {
  requestCount++;

  const log = {
    time: new Date().toLocaleString('vi-VN'),
    method: req.method,
    path: req.originalUrl
  };

  logs.unshift(log);
  if (logs.length > 30) logs.pop();

  console.log(`[${log.time}] ${log.method} ${log.path}`);
  next();
});

// Giao diện chung
function layout(title, content) {
  return `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <header>
      <div class="logo">ACCESS<span>MONITOR</span></div>
      <nav>
        <a href="/">Trang chủ</a>
        <a href="/news">Tin tức</a>
        <a href="/admin">Quản trị</a>
        <a href="/stats">Thống kê</a>
      </nav>
    </header>
    <main>${content}</main>
    <footer>ACCESS MONITOR · Hệ thống giám sát truy cập</footer>
  </body>
  </html>`;
}

// Trang chủ
app.get('/', (req, res) => {
  res.status(200).send(layout('Trang chủ', `
    <section class="hero">
      <p class="tag">HỆ THỐNG GIÁM SÁT</p>
      <h1>Quản lý và theo dõi<br>truy cập máy chủ</h1>
      <p>Theo dõi hoạt động, kiểm soát quyền truy cập và xem nhật ký hệ thống.</p>
      <a class="btn" href="/stats">Xem thống kê</a>
    </section>

    <section class="cards">
      <div class="card"><h3>01</h3><h2>Giám sát</h2><p>Ghi nhận các yêu cầu gửi đến máy chủ.</p></div>
      <div class="card"><h3>02</h3><h2>Bảo mật</h2><p>Kiểm soát truy cập khu vực quản trị.</p></div>
      <div class="card"><h3>03</h3><h2>Thống kê</h2><p>Hiển thị số lượng yêu cầu truy cập.</p></div>
    </section>
  `));
});

// Trang tin tức
app.get('/news', (req, res) => {
  res.status(200).send(layout('Tin tức', `
    <section class="page-title">
      <p class="tag">CẬP NHẬT</p>
      <h1>Tin tức hệ thống</h1>
      <p>Thông tin hoạt động và bảo mật máy chủ.</p>
    </section>
    <section class="card">
      <h2>Hệ thống đang hoạt động</h2>
      <p>Máy chủ Express đã sẵn sàng tiếp nhận các yêu cầu truy cập.</p>
    </section>
    <section class="card">
      <h2>Giám sát truy cập</h2>
      <p>Các yêu cầu HTTP được ghi nhận tự động thông qua Middleware.</p>
    </section>
  `));
});

// Trang quản trị - hiển thị biểu mẫu nhập mã
app.get('/admin', (req, res) => {
  res.status(200).send(layout('Đăng nhập quản trị', `
    <section class="login card">
      <p class="tag">KHU VỰC BẢO MẬT</p>
      <h1>Đăng nhập quản trị</h1>
      <p>Vui lòng nhập mã truy cập để tiếp tục.</p>
      <form action="/admin" method="POST">
        <input type="password" name="accessCode"
          placeholder="Nhập mã truy cập" required>
        <button class="btn" type="submit">Xác nhận</button>
      </form>
    </section>
  `));
});

// Kiểm tra mã truy cập
app.post('/admin', (req, res) => {
  if (req.body.accessCode !== ACCESS_CODE) {
    return res.status(403).send(layout('403 - Từ chối truy cập', `
      <section class="error card">
        <h1>403</h1>
        <h2>Truy cập bị từ chối</h2>
        <p>Mã truy cập không chính xác. Bạn không có quyền vào trang quản trị.</p>
        <a class="btn" href="/admin">Thử lại</a>
      </section>
    `));
  }

  res.status(200).send(layout('Quản trị hệ thống', `
    <section class="page-title">
      <p class="tag">ADMINISTRATOR</p>
      <h1>Quản trị hệ thống</h1>
      <p>Chào mừng bạn đến với khu vực quản trị.</p>
    </section>
    <section class="card">
      <h2>Trạng thái máy chủ</h2>
      <p class="success">● Máy chủ đang hoạt động bình thường</p>
      <p>Tổng số yêu cầu đã nhận: <strong>${requestCount}</strong></p>
      <a class="btn" href="/stats">Xem nhật ký</a>
    </section>
  `));
});

// Trang thống kê
app.get('/stats', (req, res) => {
  const rows = logs.map(log => `
    <tr>
      <td>${log.time}</td>
      <td>${log.method}</td>
      <td>${log.path}</td>
    </tr>
  `).join('');

  res.status(200).send(layout('Thống kê truy cập', `
    <section class="page-title">
      <p class="tag">SERVER ANALYTICS</p>
      <h1>Thống kê truy cập</h1>
      <p>Theo dõi hoạt động gửi yêu cầu đến máy chủ.</p>
    </section>

    <section class="stat-box">
      <div class="card">
        <p>TỔNG SỐ YÊU CẦU</p>
        <h1>${requestCount}</h1>
        <span>Requests received</span>
      </div>
      <div class="card">
        <p>NHẬT KÝ LƯU TRỮ</p>
        <h1>${logs.length}</h1>
        <span>Recent server logs</span>
      </div>
    </section>

    <section class="card">
      <h2>Nhật ký máy chủ</h2>
      <div class="table-wrap">
        <table>
          <tr><th>Thời gian</th><th>Phương thức</th><th>Đường dẫn</th></tr>
          ${rows}
        </table>
      </div>
    </section>
  `));
});

// Xử lý trang không tồn tại
app.use((req, res) => {
  res.status(404).send(layout('404 - Không tìm thấy', `
    <section class="error card">
      <h1>404</h1>
      <h2>Không tìm thấy trang</h2>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <a class="btn" href="/">Về trang chủ</a>
    </section>
  `));
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
  console.log('Mã truy cập quản trị: 1234');
});

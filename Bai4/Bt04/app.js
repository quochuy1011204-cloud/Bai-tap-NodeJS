const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Trang nhập điểm
app.get('/', (req, res) => {
  res.status(200).render('index', { title: 'Tính điểm học tập' });
});

// Nhận dữ liệu bằng POST và tính điểm
app.post('/result', (req, res, next) => {
  try {
    const { name, regular, midterm, final } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).render('index', {
        title: 'Tính điểm học tập',
        error: 'Vui lòng nhập họ và tên.'
      });
    }

    const values = [regular, midterm, final];

    if (values.some(value => value === undefined || value.trim() === '')) {
      return res.status(400).render('index', {
        title: 'Tính điểm học tập',
        error: 'Vui lòng nhập đầy đủ cả 3 cột điểm.'
      });
    }

    const scores = values.map(Number);

    if (scores.some(score => !Number.isFinite(score) || score < 0 || score > 10)) {
      return res.status(400).render('index', {
        title: 'Tính điểm học tập',
        error: 'Điểm phải là số từ 0 đến 10.'
      });
    }

    const average =
      scores[0] * 0.2 +
      scores[1] * 0.3 +
      scores[2] * 0.5;

    let rank = 'Yếu';
    if (average >= 8.5) rank = 'Giỏi';
    else if (average >= 7) rank = 'Khá';
    else if (average >= 5) rank = 'Trung bình';

    res.status(200).render('result', {
      title: 'Kết quả học tập',
      name: name.trim(),
      regular: scores[0],
      midterm: scores[1],
      final: scores[2],
      average: average.toFixed(2),
      rank
    });
  } catch (error) {
    next(error);
  }
});

// Đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).render('result', {
    title: 'Không tìm thấy trang',
    errorMessage: 'Trang bạn truy cập không tồn tại.'
  });
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('index', {
    title: 'Có lỗi xảy ra',
    error: 'Hệ thống đang gặp lỗi. Vui lòng thử lại.'
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
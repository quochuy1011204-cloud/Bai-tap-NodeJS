
const Book = require('../models/Book');

// Hiển thị danh sách và tìm kiếm sách
exports.index = (req, res) => {
  const keyword = req.query.search || '';
  const books = keyword ? Book.search(keyword) : Book.getAll();

  res.render('index', {
    title: 'Quản lý thư viện',
    books,
    keyword
  });
};

// Xem chi tiết sách
exports.detail = (req, res) => {
  const book = Book.getById(req.params.id);

  if (!book) {
    return res.status(404).send('Không tìm thấy sách!');
  }

  res.render('detail', {
    title: 'Chi tiết sách',
    book
  });
};

// Hiển thị form thêm sách
exports.createForm = (req, res) => {
  res.render('form', {
    title: 'Thêm sách',
    book: {},
    action: '/books/add',
    error: null
  });
};

// Thêm sách mới
exports.create = (req, res) => {
  const { name, author, category, year, quantity } = req.body;

  const book = {
    name: name.trim(),
    author: author.trim(),
    category: category.trim(),
    year: Number(year),
    quantity: Number(quantity)
  };

  const error = validate(book);

  if (error) {
    return res.status(400).render('form', {
      title: 'Thêm sách',
      book,
      action: '/books/add',
      error
    });
  }

  Book.add(book);
  res.redirect('/');
};

// Hiển thị form sửa sách
exports.editForm = (req, res) => {
  const book = Book.getById(req.params.id);

  if (!book) {
    return res.status(404).send('Không tìm thấy sách!');
  }

  res.render('form', {
    title: 'Sửa thông tin sách',
    book,
    action: `/books/edit/${book.id}`,
    error: null
  });
};

// Cập nhật sách
exports.update = (req, res) => {
  const id = req.params.id;
  const oldBook = Book.getById(id);

  if (!oldBook) {
    return res.status(404).send('Không tìm thấy sách!');
  }

  const book = {
    name: (req.body.name || '').trim(),
    author: (req.body.author || '').trim(),
    category: (req.body.category || '').trim(),
    year: Number(req.body.year),
    quantity: Number(req.body.quantity)
  };

  const error = validate(book);

  if (error) {
    return res.status(400).render('form', {
      title: 'Sửa thông tin sách',
      book: { ...book, id: Number(id) },
      action: `/books/edit/${id}`,
      error
    });
  }

  Book.update(id, book);
  res.redirect('/');
};

// Xóa sách
exports.delete = (req, res) => {
  const success = Book.remove(req.params.id);

  if (!success) {
    return res.status(404).send('Không tìm thấy sách!');
  }

  res.redirect('/');
};

// Kiểm tra dữ liệu
function validate(book) {
  if (!book.name || !book.author || !book.category) {
    return 'Vui lòng nhập đầy đủ thông tin sách.';
  }

  if (!Number.isInteger(book.year) ||
      book.year < 1000 || book.year > new Date().getFullYear()) {
    return 'Năm xuất bản không hợp lệ.';
  }

  if (!Number.isInteger(book.quantity) || book.quantity < 0) {
    return 'Số lượng sách phải là số nguyên không âm.';
  }

  return null;
}

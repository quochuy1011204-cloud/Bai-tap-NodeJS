
const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');

// Danh sách và tìm kiếm sách
router.get('/', bookController.index);

// Form thêm sách
router.get('/books/add', bookController.createForm);

// Xử lý thêm sách
router.post('/books/add', bookController.create);

// Xem chi tiết
router.get('/books/:id', bookController.detail);

// Form sửa sách
router.get('/books/edit/:id', bookController.editForm);

// Xử lý sửa sách
router.post('/books/edit/:id', bookController.update);

// Xóa sách
router.post('/books/delete/:id', bookController.delete);

module.exports = router;

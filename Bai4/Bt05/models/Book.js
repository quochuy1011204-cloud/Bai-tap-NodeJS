
let books = [
  {
    id: 1,
    name: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    category: 'Kỹ năng sống',
    year: 2020,
    quantity: 15
  },
  {
    id: 2,
    name: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    category: 'Tiểu thuyết',
    year: 2019,
    quantity: 12
  },
  {
    id: 3,
    name: 'Tuổi Trẻ Đáng Giá Bao Nhiêu',
    author: 'Rosie Nguyễn',
    category: 'Kỹ năng sống',
    year: 2018,
    quantity: 10
  },
  {
    id: 4,
    name: 'Dế Mèn Phiêu Lưu Ký',
    author: 'Tô Hoài',
    category: 'Văn học',
    year: 2021,
    quantity: 20
  },
  {
    id: 5,
    name: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh',
    author: 'Nguyễn Nhật Ánh',
    category: 'Tiểu thuyết',
    year: 2017,
    quantity: 8
  },
  {
    id: 6,
    name: 'Lập Trình JavaScript Cơ Bản',
    author: 'Nguyễn Văn A',
    category: 'Công nghệ',
    year: 2022,
    quantity: 14
  },
  {
    id: 7,
    name: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Công nghệ',
    year: 2020,
    quantity: 9
  },
  {
    id: 8,
    name: 'Harry Potter',
    author: 'J. K. Rowling',
    category: 'Fantasy',
    year: 2016,
    quantity: 11
  },
  {
    id: 9,
    name: 'Bí Mật Tư Duy Triệu Phú',
    author: 'T. Harv Eker',
    category: 'Kinh doanh',
    year: 2019,
    quantity: 7
  },
  {
    id: 10,
    name: 'Cho Tôi Xin Một Vé Đi Tuổi Thơ',
    author: 'Nguyễn Nhật Ánh',
    category: 'Văn học',
    year: 2023,
    quantity: 16
  }
];

// Lấy toàn bộ sách
function getAll() {
  return books;
}

// Tìm sách theo mã
function getById(id) {
  return books.find(book => book.id === Number(id));
}

// Thêm sách
function add(data) {
  const newBook = {
    id: books.length ? Math.max(...books.map(b => b.id)) + 1 : 1,
    ...data
  };

  books.push(newBook);
  return newBook;
}

// Cập nhật sách
function update(id, data) {
  const book = getById(id);

  if (!book) return false;

  Object.assign(book, data);
  return true;
}

// Xóa sách
function remove(id) {
  const index = books.findIndex(book => book.id === Number(id));

  if (index === -1) return false;

  books.splice(index, 1);
  return true;
}

// Tìm kiếm sách
function search(keyword) {
  return books.filter(book =>
    book.name.toLowerCase().includes(keyword.toLowerCase())
  );
}

module.exports = {
  getAll,
  getById,
  add,
  update,
  remove,
  search
};

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const products = [
  ['Áo thun nam Basic',199000,'Áo thun','Áo thun nam cotton mềm mại, dễ phối đồ.'],
  ['Áo polo nam cao cấp',299000,'Áo polo','Áo polo nam phong cách lịch sự, trẻ trung.'],
  ['Áo sơ mi trắng nam',350000,'Áo sơ mi','Áo sơ mi trắng phù hợp đi học và đi làm.'],
  ['Áo khoác bomber nam',550000,'Áo khoác','Áo khoác bomber phong cách năng động.'],
  ['Quần jean nam xanh',450000,'Quần jean','Quần jean nam trẻ trung, dễ phối áo.'],
  ['Quần kaki nam',390000,'Quần kaki','Quần kaki nam kiểu dáng hiện đại.'],
  ['Quần short nam',220000,'Quần short','Quần short thoải mái cho ngày hè.'],
  ['Quần tây nam',490000,'Quần tây','Quần tây nam lịch lãm, thanh lịch.'],
  ['Giày sneaker nam',690000,'Giày dép','Giày sneaker phù hợp phong cách hằng ngày.'],
  ['Giày thể thao nam',750000,'Giày dép','Giày thể thao năng động và thoải mái.'],
  ['Túi đeo chéo nam',280000,'Phụ kiện','Túi đeo chéo nhỏ gọn, tiện lợi.'],
  ['Ví da nam',250000,'Phụ kiện','Ví da nam thiết kế đơn giản, tinh tế.']
].map((p,i)=>({
  id:i+1,name:p[0],price:p[1],category:p[2],description:p[3]
}));

const images = [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-OBSNI5JFhFLqMN1MRad-UteY0D7i0cTbMiO4gSbVBQ&s=10',
  'https://product.hstatic.net/1000357687/product/preorder-poloartboard-8-copyartboard-16_1dc09684c6c840fd989d76c28726441f_master.png',
  'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
  'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600',
  'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600',
  'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
  'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600'
];

const money = n => n.toLocaleString('vi-VN') + ' đ';

function productCards(list) {
  if (!list.length) return `
    <div class="empty">
      <h3>Không tìm thấy sản phẩm!</h3>
      <p>Hãy thử từ khóa khác nhé.</p>
    </div>`;

  return `<div class="grid">${list.map(p=>`
    <article class="card">
      <a href="/products/${p.id}">
        <img src="${images[p.id-1]}" alt="${p.name}">
      </a>
      <div class="card-info">
        <span class="category">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="price">${money(p.price)}</p>
      </div>
      <div class="card-actions">
        <a class="btn" href="/products/${p.id}">Chi tiết</a>
        <a class="buy-btn" href="/buy/${p.id}">Mua ngay</a>
      </div>
    </article>
  `).join('')}</div>`;
}

function layout(title,content) {
  return `<!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${title} | MENSTYLE</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <nav class="navbar">
      <a class="logo" href="/products">MENSTYLE<span>.</span></a>
      <a href="/products">Trang chủ</a>
      <a href="/products">Sản phẩm</a>
    </nav>
    <header class="hero">
      <p class="hero-small">MEN'S FASHION COLLECTION</p>
      <h1>PHONG CÁCH CỦA BẠN</h1>
      <p>Đơn giản - Hiện đại - Nam tính</p>
      <a href="/products" class="hero-btn">KHÁM PHÁ NGAY</a>
    </header>
    <main>${content}</main>
    <footer>
      <h3>MENSTYLE.</h3>
      <p>Thời trang nam dành cho phong cách riêng của bạn.</p>
      <p>© 2026 MENSTYLE STORE</p>
    </footer>
  </body>
  </html>`;
}

function showError(res,message) {
  res.status(404).send(layout('Thông báo',`
    <div class="empty">
      <h2>${message}</h2>
      <a href="/products" class="btn">Về cửa hàng</a>
    </div>
  `));
}

app.get('/',(req,res)=>res.redirect('/products'));

app.get('/products',(req,res)=>res.send(layout('Thời trang nam',`
  <section class="intro">
    <p class="section-label">BỘ SƯU TẬP MỚI</p>
    <h2>SẢN PHẨM NỔI BẬT</h2>
    <p>Khám phá những món đồ dành cho phái mạnh.</p>
  </section>
  <section class="search-area">
    <form action="/search">
      <input name="name" placeholder="Bạn muốn tìm sản phẩm nào?" required>
      <button>Tìm kiếm</button>
    </form>
    <form action="/filter">
      <input type="number" name="maxPrice" min="0" placeholder="Nhập giá tối đa..." required>
      <button>Lọc giá</button>
    </form>
  </section>
  <p class="count">Tất cả sản phẩm (${products.length})</p>
  ${productCards(products)}
`)));

app.get('/products/:id',(req,res)=>{
  const p=products.find(x=>x.id===Number(req.params.id));
  if(!p)return showError(res,'Không tìm thấy sản phẩm!');

  res.send(layout(p.name,`
    <section class="product-detail">
      <img src="${images[p.id-1]}" alt="${p.name}">
      <div class="detail-info">
        <span class="category">${p.category}</span>
        <h2>${p.name}</h2>
        <p>${p.description}</p>
        <p class="price">${money(p.price)}</p>
        <p class="description">Sản phẩm thời trang nam MENSTYLE.</p>
        <a href="/buy/${p.id}" class="buy-btn">Mua ngay</a>
        <a href="/products" class="btn">Quay lại</a>
      </div>
    </section>
  `));
});

app.get('/search',(req,res)=>{
  const keyword=String(req.query.name||'').trim();
  if(!keyword)return showError(res,'Vui lòng nhập tên sản phẩm!');

  const result=products.filter(p=>
    p.name.toLowerCase().includes(keyword.toLowerCase())||
    p.category.toLowerCase().includes(keyword.toLowerCase())
  );

  res.send(layout('Kết quả tìm kiếm',`
    <section class="intro">
      <p class="section-label">KẾT QUẢ TÌM KIẾM</p>
      <h2>SẢN PHẨM BẠN CẦN</h2>
      <p>Tìm thấy ${result.length} sản phẩm.</p>
    </section>
    ${productCards(result)}
    <a href="/products" class="btn back">Quay lại cửa hàng</a>
  `));
});

app.get('/filter',(req,res)=>{
  const raw=req.query.maxPrice, max=Number(raw);
  if(raw===undefined||raw.trim()===''||!Number.isFinite(max)||max<0)
    return showError(res,'Giá tối đa không hợp lệ!');

  const result=products.filter(p=>p.price<=max);
  res.send(layout('Lọc sản phẩm',`
    <section class="intro">
      <p class="section-label">LỌC THEO GIÁ</p>
      <h2>SẢN PHẨM PHÙ HỢP</h2>
      <p>Tìm thấy ${result.length} sản phẩm.</p>
    </section>
    ${productCards(result)}
    <a href="/products" class="btn back">Quay lại cửa hàng</a>
  `));
});

// ROUTE MUA HANG: PHẢI ĐẶT TRƯỚC MIDDLEWARE 404
app.get('/buy/:id',(req,res)=>{
  const p=products.find(x=>x.id===Number(req.params.id));
  if(!p)return showError(res,'Không tìm thấy sản phẩm!');

  res.send(layout('Xác nhận mua hàng',`
    <div class="purchase-box">
      <div class="success-icon">✓</div>
      <h2>ĐẶT HÀNG THÀNH CÔNG!</h2>
      <p>Cảm ơn bạn đã lựa chọn MENSTYLE.</p>
      <img src="${images[p.id-1]}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">${money(p.price)}</p>
      <p>Đơn hàng của bạn đã được ghi nhận.</p>
      <a href="/products" class="btn">Tiếp tục mua sắm</a>
    </div>
  `));
});

// ĐẶT CUỐI CÙNG ĐỂ KHÔNG CHẶN CÁC ROUTE Ở TRÊN
app.use((req,res)=>showError(res,'404 - Trang không tồn tại!'));

app.listen(PORT,()=>{
  console.log(`MENSTYLE dang chay tai http://localhost:${PORT}`);
});
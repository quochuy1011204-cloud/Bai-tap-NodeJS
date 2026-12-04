# Bài 04: Xây dựng ứng dụng tính điểm học tập

## 1. Giới thiệu

Đây là bài thực hành NodeJS sử dụng Express và Pug để xây dựng ứng dụng tính điểm học tập.

Ứng dụng cho phép nhập họ tên sinh viên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Sau khi nhấn tính kết quả, chương trình sẽ tính điểm trung bình và hiển thị xếp loại học tập.

## 2. Công nghệ sử dụng

- NodeJS
- Express
- Pug
- HTML, CSS
- Visual Studio Code

## 3. Các bước thực hiện trên máy cá nhân

**Bước 1: Tạo thư mục Bt04**

```cmd
mkdir Bt04
cd Bt04
```

**Bước 2: Khởi tạo dự án và cài thư viện**

```cmd
npm init -y
npm install express pug
```

**Bước 3: Tạo các thư mục và tập tin**

```text
Bt04/
├── app.js
├── package.json
├── views/
│   ├── index.pug
│   └── result.pug
└── public/
    └── style.css
```

**Bước 4: Chạy chương trình**

```cmd
node app.js
```

Mở trình duyệt tại địa chỉ:

```text
http://localhost:3000
```

## 4. Kết quả thực hiện trên localhost

### Ảnh 1: Giao diện nhập thông tin và điểm
<img width="1331" height="751" alt="image" src="https://github.com/user-attachments/assets/d37a5e9e-2bc9-496c-842b-cd81e10439fa" />


### Ảnh 2: Nhập thông tin sinh viên

<img width="947" height="534" alt="image" src="https://github.com/user-attachments/assets/a93f1a37-260c-48de-a070-36708cbc1e5a" />

### Ảnh 3: Kết quả tính điểm
<img width="810" height="672" alt="image" src="https://github.com/user-attachments/assets/41b2f766-197a-4307-8eab-e65182ceaeb3" />




## 5. Công thức tính điểm

Điểm trung bình được tính theo công thức:

- Điểm thường xuyên: 20%.
- Điểm giữa kỳ: 30%.
- Điểm cuối kỳ: 50%.

Công thức:

```text
Điểm trung bình =
Điểm thường xuyên × 0.2
+ Điểm giữa kỳ × 0.3
+ Điểm cuối kỳ × 0.5
```

Xếp loại học tập:

- Từ 8.5 trở lên: Giỏi.
- Từ 7 đến dưới 8.5: Khá.
- Từ 5 đến dưới 7: Trung bình.
- Dưới 5: Yếu.

6. Triển khai ứng dụng lên Free Host

Em sử dụng Render để triển khai ứng dụng NodeJS.

Các bước thực hiện:

Đưa mã nguồn Bt04 lên GitHub.

Truy cập https://render.com/.

Đăng nhập bằng tài khoản GitHub.

Chọn New và chọn Web Service.

Kết nối repository chứa mã nguồn Bt04.

Cấu hình thông tin triển khai:

Runtime: Node
Build Command: npm install
Start Command: node app.js

Chọn Deploy Web Service.

Chờ Render triển khai hoàn tất.

Truy cập đường link Render cung cấp để kiểm tra ứng dụng.

Đường link ứng dụng đã triển khai

Link: Dán đường link Render sau khi triển khai thành công tại đây.

https://bai-tap-nodejs.onrender.com




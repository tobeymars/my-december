# My December 🎄
Thiệp Noel động: mở quà, tự chạy ảnh, nhạc, tuyết và lời chúc. Không cần backend.

## Cá nhân hóa
1. Đặt ảnh vào `assets/images/`, đặt tên `01.jpg`, `02.jpg`, `03.jpg` hoặc chỉnh danh sách `photos` trong `config.js`. Có thể thêm bao nhiêu ảnh tùy thích. Ảnh chưa có sẽ hiển thị khung Noel mẫu.
2. Chỉnh `recipient`, `sender`, `message`, `secondsPerPhoto` trong `config.js`.
3. Nhạc Jingle Bells (giai điệu thuộc phạm vi công cộng, bản tổng hợp music-box tạo riêng) đã có sẵn tại `assets/music/noel.mp3`. Có thể thay bằng nhạc bạn có quyền sử dụng, giữ nguyên tên file.
4. Mở `index.html` hoặc chạy Live Server trong VS Code. Bấm mở quà để trình duyệt cho phép phát âm thanh.

## Public bằng GitHub Pages
- Tạo repo Public `my-december` tại https://github.com/new (không khởi tạo README).
- Upload toàn bộ **nội dung** thư mục này vào repo, giữ nguyên cấu trúc assets. Hoặc chạy:

```bash
git init
git add .
git commit -m "Christmas gift"
git branch -M main
git remote add origin https://github.com/USERNAME/my-december.git
git push -u origin main
```

- Settings > Pages > Deploy from a branch > main > /(root) > Save.
- Sau khi triển khai thành công, link thường là `https://USERNAME.github.io/my-december/`.
- Ảnh và lời chúc trên repo public có thể được người khác xem. Chỉ dùng ảnh được phép chia sẻ.

# Hướng dẫn Deploy lên Vercel

## Bước 1: Cài đặt Vercel CLI (nếu chưa có)

```bash
npm install -g vercel
```

## Bước 2: Deploy

Mở Terminal, cd vào thư mục `hoa-don-vercel` và chạy:

```bash
cd ~/Downloads/hoa-don-vercel
vercel
```

## Bước 3: Làm theo hướng dẫn

Vercel CLI sẽ hỏi một số câu hỏi:

1. **Set up and deploy?** → Nhấn `Y` (Yes)
2. **Which scope?** → Chọn account của bạn
3. **Link to existing project?** → Nhấn `N` (No)
4. **What's your project's name?** → Nhập tên (ví dụ: `hoa-don-tien-phong`)
5. **In which directory is your code located?** → Nhấn Enter (dùng thư mục hiện tại)
6. **Want to override the settings?** → Nhấn `N` (No)

## Bước 4: Xong!

Sau khi deploy xong, Vercel sẽ cho bạn URL như:
```
https://hoa-don-tien-phong.vercel.app
```

## Cập nhật sau này

Khi bạn muốn cập nhật app:

```bash
cd ~/Downloads/hoa-don-vercel
vercel --prod
```

## Lưu ý quan trọng

- File `index.html` sẽ tự động được serve tại root URL
- App hoàn toàn miễn phí trên Vercel
- Không cần cấu hình gì thêm, chỉ cần deploy là xong!
- Nhớ giữ URL Apps Script của bạn để paste vào app sau khi deploy

## Nếu chưa có tài khoản Vercel

1. Vào https://vercel.com/signup
2. Đăng ký bằng GitHub, GitLab, hoặc Email
3. Sau đó chạy `vercel login` để đăng nhập

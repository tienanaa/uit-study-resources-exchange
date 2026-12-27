# Studex UIT

Nền tảng mua, bán, tặng và trao đổi học liệu cũ nội bộ dành riêng cho sinh viên Trường ĐH Công nghệ Thông tin — ĐHQG-HCM (`@gm.uit.edu.vn`), hẹn giao nhận trực tiếp tại trường. Dự án được xây dựng dựa trên thiết kế đồ án môn học **IE310 — Tư duy Thiết kế**.

---

## Tính năng chính
- **Xác thực sinh viên UIT:** Đăng ký / đăng nhập bằng email `@gm.uit.edu.vn` + OTP; yêu cầu đăng nhập dạng overlay khi sử dụng chức năng cá nhân.
- **Khám phá & Lọc học liệu:** Lọc theo mã môn, danh mục, độ mới, mức ghi chú, hình thức (`Bán lẻ`, `Combo`, `Free`, `Đổi sách`), khoảng giá và hỏi đáp công khai dưới bài đăng.
- **Quầy của tôi (Bài bán & Cần mua):**
  - Đăng bài bán theo template động 3 danh mục kèm xem trước thẻ bài và **gợi ý giá tham khảo**.
  - Đăng nhu cầu tìm mua và nhận **gợi ý bài khớp theo 7 trọng số (`% phù hợp`)** + khớp đổi 2 chiều.
- **Lịch rảnh ẩn thời khóa biểu:** Đồng bộ / hủy đồng bộ lịch học cá nhân (chỉ chủ tài khoản thấy), kéo chọn khung giờ rảnh công khai và xem lịch người bán dạng overlay.
- **Chat gắn thẻ & Thông báo:** Khung chat popup góc phải (hỗ trợ phóng to toàn màn hình), tách kịch bản Người mua / Người bán, khóa giao dịch 1-N, đánh giá sau hoàn tất; hệ thống dropdown & trang Thông báo (`/notifications`).

---

## Tech Stack

| Thành phần | Công nghệ |
|---|---|
| **Frontend** | React 19, Vite 8, React Router DOM 7, CSS thuần (`Be Vietnam Pro`, `Jockey One`) |
| **Backend** | Node.js (v22+), Express 5, CORS, `@supabase/supabase-js` |
| **Database & BaaS** | Supabase (PostgreSQL, Auth, Storage, Realtime, RLS, RPC) |
| **AI Service** | `ai_service/` *(khung mở rộng cho Phase 2)* |

---

## Cấu trúc thư mục

```text
uit-study-resources-exchange/
├── frontend/                  # SPA React + Vite (src/pages, src/components, src/services, src/styles)
├── backend/
│   ├── src/                   # Express 5 API (config, controllers, routes, server.js)
│   └── supabase/              # SQL schema (migrations/001_initial_schema.sql) & dữ liệu mẫu (seed.sql)
├── ai_service/                # Khung dịch vụ AI mở rộng
└── docs/                      # Tài liệu PRD & Kiến trúc hệ thống
```

---

## Cài đặt & Chạy thử

> **Yêu cầu:** Node.js >= 20.6 (khuyến nghị Node 22 LTS).

### 1. Chạy Frontend (xem thử ngay với dữ liệu mẫu cục bộ)
```bash
cd frontend
npm install
npm run dev
```
Mở `http://localhost:5173`. *(Khi chưa nối Supabase, dữ liệu chạy ở chế độ xem trước trên trình duyệt).*

### 2. Kết nối Database Supabase & chạy Backend
1. Tạo project tại [Supabase Dashboard](https://supabase.com/dashboard), mở **SQL Editor** và chạy lần lượt:
   - `backend/supabase/migrations/001_initial_schema.sql`
   - `backend/supabase/seed.sql`
2. Cấu hình `backend/.env` từ `backend/.env.example` (điền `SUPABASE_URL` và `SUPABASE_KEY`).
3. Khởi chạy Backend:
```bash
cd backend
npm install
npm run dev
```
Kiểm tra API tại `http://localhost:5000/api/v1/health`.

---

## Hạn chế hiện tại
- **Sản phẩm demo đồ án môn học:** Khi chưa kết nối project Supabase, dữ liệu (bài đăng, chat, thông báo, lịch rảnh) đang chạy ở chế độ mô phỏng cục bộ trên trình duyệt.
- **Chưa tích hợp AI thật:** Thư mục `ai_service/` mới là khung chờ mở rộng; các phần gợi ý độ phù hợp, gợi ý giá và phản hồi trong khung chat hiện đang dùng dữ liệu và kịch bản mô phỏng.
- **Chưa kết nối hệ thống nội bộ UIT:** Chưa đồng bộ tự động thời khóa biểu từ cổng đào tạo UIT và chưa gửi email OTP thực tế khi chưa cấu hình Supabase Auth.

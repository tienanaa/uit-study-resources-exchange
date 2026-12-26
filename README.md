# Studex UIT — Nền tảng Mua, Bán & Trao đổi Học liệu Cũ Sinh viên UIT

**Studex UIT** (`uit-study-resources-exchange`) là ứng dụng web nội bộ dành riêng cho sinh viên Trường Đại học Công nghệ Thông tin — ĐHQG-HCM (xác thực qua email `@gm.uit.edu.vn`), giúp mua bán, trao đổi và tặng lại giáo trình, tài liệu ôn thi, dụng cụ học tập một cách minh bạch, đúng mã môn và hẹn giao nhận thuận tiện ngay tại trường.

---

## 1. Bài toán giải quyết
Xuất phát từ khảo sát sinh viên UIT (môn IE310 — Tư duy Thiết kế), việc trao đổi học liệu tự phát trên mạng xã hội gặp 4 vấn đề lớn:
- **Đứt gãy cung – cầu:** Bài đăng trôi nhanh, khó tìm đúng mã môn học (`SS007`, `IT003`, `MA003`...).
- **Rào cản đăng bán:** Mất công mô tả tình trạng, khó định giá, lặp lại các câu hỏi giống nhau.
- **Thiếu minh bạch & niềm tin:** Tài khoản ẩn danh, sách nhận về không đúng mô tả.
- **Khó hẹn giao nhận:** Lệch lịch học giữa các lớp, ngại công khai thời khóa biểu cá nhân.

## 2. Tính năng cốt lõi (MVP)
- **Xác thực nội bộ UIT (`BR-01`):** Chỉ cho phép đăng ký bằng email `@gm.uit.edu.vn` kèm xác thực OTP.
- **Đăng bài nhanh theo Template động (`BR-02` – `BR-04`):** Hỗ trợ 3 danh mục cha (*Sách & Giáo trình*, *Tài liệu in & Ôn thi*, *Dụng cụ & Thiết bị học tập*) với 4 hình thức: `Bán lẻ`, `Combo`, `Free / Tặng` (khóa giá `0 đ`), `Đổi sách 2 chiều`.
- **Gợi ý giá tham khảo (`BR-08`):** Thống kê 3 mốc Thấp nhất – Trung vị – Cao nhất từ giao dịch hoàn tất trong 90 ngày gần nhất (có fallback khi dữ liệu ít).
- **Tìm kiếm & Hỏi đáp công khai (`BR-05`, `BR-06`):** Lọc theo mã môn, danh mục, hình thức, giá; tách biệt mục Hỏi đáp công khai với khung chat riêng.
- **Nhờ tìm sách & Matching theo trọng số (`BR-07`):** Chấm `% phù hợp` theo 7 tiêu chí và phát hiện **Khớp đổi 2 chiều**.
- **Chat gắn thẻ & Vòng đời giao dịch 4 giai đoạn (`BR-09`, `BR-10`):** Khóa bài đăng bằng PostgreSQL ACID Transaction Lock khi người bán xác nhận, tự động mở bán lại nếu hủy.
- **Lịch rảnh ẩn thời khóa biểu (`BR-11`):** Chỉ công khai khung giờ rảnh (`FREE_PUBLIC`) và điểm hẹn trong khuôn viên UIT, ẩn hoàn toàn lịch học cá nhân (`PRIVATE_CLASS`).

---

## 3. Kiến trúc & Công nghệ sử dụng

| Tầng | Công nghệ |
|---|---|
| **Frontend** | React 19, Vite 8, React Router DOM 7, CSS thuần |
| **Backend** | Node.js (v22+), Express 5, CORS, `@supabase/supabase-js` |
| **Database & BaaS** | **Supabase** (PostgreSQL + Auth + Storage + Realtime + RLS + RPC) |
| **AI Service** | `ai_service/` (khung mở rộng cho gợi ý matching / nhận diện tình trạng từ ảnh) |

---

## 4. Cấu trúc thư mục

```text
uit-study-resources-exchange/
├── docs/
│   ├── studex_uit_ba_prd.md                 # Tài liệu phân tích nghiệp vụ & PRD (v1.1)
│   └── studex_uit_system_architecture.md    # Kiến trúc hệ thống, ERD & API Contract (v1.1)
├── backend/
│   ├── supabase/
│   │   ├── migrations/001_initial_schema.sql # Schema PostgreSQL, Index, RLS & RPC Locks
│   │   └── seed.sql                          # Dữ liệu mẫu Danh mục 2 cấp & Mã môn UIT
│   ├── src/
│   │   ├── config/supabase.js                # Khởi tạo Supabase client
│   │   ├── controllers/                      # Logic xử lý auth, listings, users, demands, transactions
│   │   ├── routes/index.js                   # Định tuyến REST API (/api/v1/*)
│   │   └── server.js                         # Entrypoint Express 5
│   ├── .env.example                          # Mẫu biến môi trường
│   └── guide.md                              # Hướng dẫn chi tiết cho Backend
├── frontend/
│   ├── src/
│   │   ├── components/                       # Navbar, Footer, ProductCard, Composer
│   │   ├── pages/                            # Home, ProductDetail, MyProducts, Demands, Messages, Profile, Login, Register, Guide
│   │   ├── services/api.js                   # Client gọi Backend REST API
│   │   └── styles/global.css                 # Hệ thống giao diện & design tokens
│   └── index.html
├── ai_service/                               # Dịch vụ AI (Phase 2)
└── README.md
```

---

## 5. Hướng dẫn cài đặt & khởi chạy

### Yêu cầu
- **Node.js >= 20.6** (khuyến nghị Node 22 LTS)
- Tài khoản [Supabase](https://supabase.com/) (miễn phí)

### Bước 1: Tạo dự án & Database trên Supabase
1. Đăng nhập [Supabase Dashboard](https://supabase.com/dashboard) và chọn **New Project**.
2. Vào mục **SQL Editor** và chạy lần lượt 2 file:
   - `backend/supabase/migrations/001_initial_schema.sql`
   - `backend/supabase/seed.sql`
3. Vào **Project Settings → API** để lấy `Project URL` và `API Key`.

### Bước 2: Chạy Backend
```bash
cd backend
npm install
cp .env.example .env
# Điền SUPABASE_URL và SUPABASE_KEY vào backend/.env
npm run dev
```
Backend mặc định chạy tại `http://localhost:5000` (kiểm tra health check tại `GET /api/v1/health`).

### Bước 3: Chạy Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend mặc định chạy tại `http://localhost:5173`. *(Nếu chưa cấu hình Supabase, giao diện vẫn tự hiển thị dữ liệu mẫu cục bộ để kiểm thử UI).*

---

## 6. Tài liệu liên quan
- **PRD / BA Spec:** [docs/studex_uit_ba_prd.md](docs/studex_uit_ba_prd.md)
- **Kiến trúc hệ thống (ERD & API):** [docs/studex_uit_system_architecture.md](docs/studex_uit_system_architecture.md)
- **Thiết kế giao diện (Figma):** [Figma Prototype — Studex UIT](https://www.figma.com/design/702XgPkrGrPfCD57byEwMa/ie310?node-id=199-390)

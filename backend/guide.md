# Hướng dẫn cài đặt & chạy Backend (Studex UIT)

## 1. Yêu cầu môi trường
- Node.js >= 20.6 (khuyến nghị Node 22 LTS — hỗ trợ sẵn `--env-file-if-exists` và `--watch`).

## 2. Cài đặt dependencies

```bash
cd backend
npm install
```

## 3. Khởi tạo Database trên Supabase
1. Tạo project mới tại [https://supabase.com/dashboard](https://supabase.com/dashboard).
2. Mở **SQL Editor** và chạy lần lượt 2 file:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/seed.sql`
3. Trong **Project Settings → API**, lấy `Project URL` và `API Key` (`service_role` hoặc `anon` key).

## 4. Cấu hình biến môi trường
Sao chép `.env.example` thành `.env` và điền thông tin Supabase:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://<your-project-ref>.supabase.co
SUPABASE_KEY=<your-supabase-key>
```

## 5. Chạy Backend

```bash
npm run dev
```

Kiểm tra server hoạt động tại: `http://localhost:5000/api/v1/health`

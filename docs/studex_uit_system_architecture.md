# STUDEX UIT — TÀI LIỆU KIẾN TRÚC HỆ THỐNG & THIẾT KẾ KỸ THUẬT (SYSTEM ARCHITECTURE / TDD)

> [!NOTE]
> **Phiên bản v1.1 (Cập nhật ngày 26/12/2026):** Đã đồng bộ 100% với Tech Stack và cấu trúc mã nguồn thực tế của workspace `uit-study-resources-exchange` (React 19 + Vite 8 + Express 5 + Supabase + `ai_service`). Đồng thời giữ nguyên thiết kế đích cho Database ERD và API Contract để đội ngũ triển khai theo đúng PRD và [Figma](https://www.figma.com/design/702XgPkrGrPfCD57byEwMa/ie310?node-id=199-390).

---

## 1. Kiến trúc Tổng thể & Tech Stack Thực tế

### 1.1. Mô hình Kiến trúc: **Client–Server SPA + BaaS (Supabase) + AI Service**
* **Cấu trúc Repository (`uit-study-resources-exchange`):** Tách thành 3 thư mục độc lập:
  1. `frontend/`: Single Page Application (SPA) xây dựng bằng **React 19 + Vite 8 + React Router DOM 7** (JavaScript / JSX).
  2. `backend/`: REST API Server xây dựng bằng **Node.js + Express 5** (JavaScript), tổ chức theo mô hình **MVC / Layered** (`config`, `controllers`, `routes`), giao tiếp trực tiếp với **Supabase** qua `@supabase/supabase-js`.
  3. `ai_service/`: Dịch vụ AI độc lập (hiện mới khởi tạo `.gitkeep`), sẵn sàng mở rộng cho tính năng gợi ý matching / chấm tình trạng học liệu bằng ảnh.
* **Lý do phù hợp với quy mô sinh viên UIT:** Dùng **Supabase** gộp sẵn PostgreSQL (ACID), Auth (OTP email), Storage (lưu ảnh), và Realtime (Chat & cập nhật trạng thái giao dịch) giúp đội ngũ sinh viên triển khai nhanh, không tốn công vận hành riêng Redis / BullMQ / S3 / Socket.io server ở giai đoạn MVP.

### 1.2. Sơ đồ Kiến trúc Hệ thống (High-Level Architecture)

```mermaid
flowchart TD
    User["Sinh viên UIT (Web Desktop / Mobile Browser)"] --> FE["Frontend: React 19 + Vite 8 + React Router 7 (JSX)"]
    FE -->|REST API HTTPS (frontend/src/services/api.js)| BE["Backend: Node.js + Express 5 (backend/src)"]
    FE -.->|Realtime Chat & Status Updates| SB_RT["Supabase Realtime (Postgres Changes / Broadcast)"]

    BE -->|@supabase/supabase-js| SB[("Supabase Platform")]
    SB --> PG[("PostgreSQL (Dữ liệu chính + ACID Lock + JSONB + pg_cron)")]
    SB --> AUTH["Supabase Auth (Email @gm.uit.edu.vn + OTP / JWT)"]
    SB --> ST["Supabase Storage (Lưu 2-6 ảnh bài đăng)"]
    SB --> SB_RT

    BE -.->|HTTP/REST (Tích hợp mở rộng)| AI["AI Service (ai_service/ - Chưa triển khai)"]
```

### 1.3. Bảng Tech Stack Thực tế vs Thiết kế gốc

| Tầng hệ thống | Thiết kế gốc (v1.0) | Thực tế trong mã nguồn (v1.1) | Trạng thái hiện tại |
|---|---|---|---|
| **Frontend** | Next.js (App Router, TS), Tailwind CSS, TanStack Query | **React `^19.2.8` + Vite `^8.3.0` + React Router DOM `^7.18.4` (JS/JSX)** + CSS thuần (`global.css`) | Đã cài đặt dependencies, khung trang đang rỗng (`0 bytes`). |
| **Backend** | NestJS (TS) + Prisma/Drizzle ORM | **Express `^5.2.1` + CORS `^2.8.6` + `@supabase/supabase-js` `^2.117.2` (JS)** | Đã cài đặt dependencies & `.env`, chưa viết code trong `src/`. |
| **Database chính** | PostgreSQL tự quản lý | **Supabase PostgreSQL** (kết nối qua `SUPABASE_URL`, `SUPABASE_KEY`) | Chưa có file SQL schema / migration trong repo. |
| **Auth & OTP** | Tự build + Redis TTL 5p + Resend/SES | **Supabase Auth** (hỗ trợ Email OTP, JWT, giới hạn domain `@gm.uit.edu.vn` ở tầng Backend/Trigger) | Chưa triển khai. |
| **Realtime Chat** | Socket.io + Redis Adapter | **Supabase Realtime** (lắng nghe thay đổi bảng `messages`, `transactions`, `listings`) | Chưa triển khai. |
| **Lưu trữ ảnh** | Cloudflare R2 / AWS S3 (Presigned URL) | **Supabase Storage** (Signed Upload URL / Public Bucket) | Chưa triển khai. |
| **Background Jobs** | Redis + BullMQ (Auto-complete 48h) | **Supabase `pg_cron`** (hoặc Cron job trên Express) kiểm tra `auto_complete_at <= NOW()` | Chưa triển khai. |
| **AI Service** | Chưa tách (Phase 2) | Thư mục riêng **`ai_service/`** | Mới có `.gitkeep`. |

### 1.4. Cấu trúc Mã nguồn Thực tế (Repository Snapshot — Commit `e7ed411`)

```text
uit-study-resources-exchange/
├── ai_service/
│   └── .gitkeep                       # [Trống] Chưa có mã nguồn
├── backend/
│   ├── .env                           # Đã khai báo SUPABASE_URL, SUPABASE_KEY
│   ├── guide.ms                       # Hướng dẫn chạy BE (lưu ý: sai đuôi .ms -> nên đổi .md)
│   ├── package.json                   # express 5, cors, @supabase/supabase-js (thiếu script "dev")
│   └── src/
│       ├── server.js                  # [0 bytes] Chưa khởi tạo Express app
│       ├── config/supabase.js         # [0 bytes] Chưa khởi tạo Supabase client
│       ├── controllers/               # [Trống]
│       └── routes/                    # [Trống]
└── frontend/
    ├── index.html & vite.config.js    # Cấu hình Vite mặc định
    ├── package.json                   # react 19, react-dom 19, react-router-dom 7, vite 8
    └── src/
        ├── App.jsx & main.jsx         # Đang chứa code demo React cơ bản (chưa gắn Router)
        ├── index.html                 # [File thừa/untracked] Trùng với frontend/index.html
        ├── services/api.js            # [0 bytes] Chưa cấu hình HTTP client gọi Backend
        ├── styles/global.css          # [0 bytes] Chưa định nghĩa design tokens
        ├── components/                # [0 bytes] Composer.jsx, Footer.jsx, Navbar.jsx, ProductCard.jsx
        └── pages/                     # [0 bytes] Home, ProductDetail, MyProducts, Profile, Login, Register, Guide
                                       #           ⚠️ Cart.jsx, Checkout.jsx, OrderSuccess.jsx (lệch PRD)
```

---

## 2. Thiết kế Cơ sở Dữ liệu Đích (Target Database ERD — Supabase PostgreSQL)

> [!IMPORTANT]
> **Trạng thái Database:** Mã nguồn hiện **chưa có file migration SQL** nào. Sơ đồ ERD dưới đây là **thiết kế chuẩn PostgreSQL dành cho Supabase** đáp ứng toàn bộ PRD: Danh mục 2 cấp + Combo đa danh mục (`BR-02`, `BR-03`), 3 Template động (`condition_attributes JSONB`), Đổi sách 2 chiều (`exchange_listing_id`), Ẩn thời khóa biểu (`slot_type`), và Hỏi đáp công khai tách riêng Chat.
> *(Lưu ý: Cần kiểm tra trên Supabase Dashboard xem nhóm đã tạo sẵn bảng nào chưa; nếu chưa, dùng schema này làm migration đầu tiên vào `backend/supabase/migrations/`).*

```mermaid
erDiagram
    USERS ||--o{ USER_AVAILABILITY_SLOTS : "has"
    USERS ||--o{ LISTINGS : "sells"
    USERS ||--o{ DEMANDS : "posts"
    USERS ||--o{ REVIEWS : "receives"
    COURSES ||--o{ LISTINGS : "belongs_to"
    COURSES ||--o{ DEMANDS : "searches"
    CATEGORIES ||--o{ CATEGORIES : "parent_of"
    LISTINGS ||--o{ LISTING_CATEGORIES : "tagged"
    CATEGORIES ||--o{ LISTING_CATEGORIES : "includes"
    LISTINGS ||--o{ LISTING_QUESTIONS : "has_qa"
    CONVERSATIONS ||--o{ MESSAGES : "contains"
    CONVERSATIONS ||--o{ TRANSACTIONS : "tracks"
    LISTINGS ||--o{ TRANSACTIONS : "primary_item"
    TRANSACTIONS ||--o| REVIEWS : "rated_by"

    USERS {
        uuid id PK "Liên kết auth.users(id) nếu dùng Supabase Auth"
        string email UK "Chỉ đuôi @gm.uit.edu.vn"
        string full_name
        string role "STUDENT | ADMIN"
        decimal avg_rating
        int review_count
        string status "ACTIVE | SUSPENDED"
    }

    USER_AVAILABILITY_SLOTS {
        uuid id PK
        uuid user_id FK
        int day_of_week "2..8"
        time start_time
        time end_time
        string slot_type "FREE_PUBLIC | PRIVATE_CLASS"
        string preferred_location
    }

    COURSES {
        string code PK "VD: SS003, SS007"
        string name
        string faculty
    }

    CATEGORIES {
        int id PK
        int parent_id FK "NULL nếu là danh mục cha"
        string name
        string template_type "BOOK | PRINTED_DOC | DEVICE"
    }

    LISTINGS {
        uuid id PK
        uuid seller_id FK
        string course_code FK
        string title
        string listing_type "SELL | COMBO | FREE | EXCHANGE"
        int price "0 nếu FREE"
        string status "AVAILABLE | RESERVED | SOLD | EXCHANGED | HIDDEN"
        jsonb condition_attributes "Lưu động theo 3 Template"
        jsonb images "Mảng 2-6 URL ảnh trên Supabase Storage"
        string desired_exchange_course "Nullable - dùng cho Đổi sách"
        timestamp created_at
    }

    LISTING_CATEGORIES {
        uuid listing_id PK, FK
        int category_id PK, FK
    }

    LISTING_QUESTIONS {
        uuid id PK
        uuid listing_id FK
        uuid asker_id FK
        text question
        text answer
        timestamp created_at
    }

    DEMANDS {
        uuid id PK
        uuid buyer_id FK
        string course_code FK
        int[] category_ids
        int budget_min
        int budget_max
        jsonb preferences "Trọng số & tiêu chí mong muốn"
        string status "ACTIVE | FULFILLED | CLOSED"
    }

    CONVERSATIONS {
        uuid id PK
        uuid user_a_id FK
        uuid user_b_id FK
        timestamp last_message_at
    }

    MESSAGES {
        uuid id PK
        uuid conversation_id FK
        uuid sender_id FK
        uuid listing_id FK "Nullable - gắn thẻ SP"
        string message_type "TEXT | LISTING_CARD | SYSTEM"
        text content
        timestamp created_at
    }

    TRANSACTIONS {
        uuid id PK
        uuid conversation_id FK
        uuid listing_id FK "Sách chính"
        uuid exchange_listing_id FK "Nullable - Sách đổi 2 chiều"
        uuid buyer_id FK
        uuid seller_id FK
        string status "PENDING | IN_PROGRESS | COMPLETED | CANCELLED | REJECTED"
        timestamp meetup_time
        string meetup_location
        timestamp buyer_confirmed_at
        timestamp seller_confirmed_at
        timestamp auto_complete_at "Hẹn giờ 48h sau khi 1 bên xác nhận"
        string cancel_reason
    }

    REVIEWS {
        uuid id PK
        uuid transaction_id UK, FK
        uuid reviewer_id FK
        uuid seller_id FK
        int rating "1..5"
        string[] tags
        text comment
    }
```

### Chiến lược Indexing & RPC quan trọng trên Supabase PostgreSQL
1. **Lọc danh sách chính:** Composite Index trên `listings (status, course_code, listing_type, price)` giúp truy vấn lọc mặc định (`status = 'AVAILABLE'`) đạt $< 1,5\text{s}$.
2. **Lọc thuộc tính động (Độ mới, Mức ghi chú):** `GIN Index` trên cột `listings.condition_attributes`.
3. **Chống trùng giao dịch đang chạy (`BR-09`):** Partial Unique Index:
   ```sql
   CREATE UNIQUE INDEX uq_active_transaction_per_listing
   ON transactions (listing_id)
   WHERE status = 'IN_PROGRESS';
   ```
4. **Bảo vệ dữ liệu với RLS (Row Level Security):** Nếu Frontend truy vấn trực tiếp Supabase (hoặc dùng Supabase Realtime), bắt buộc bật RLS trên mọi bảng — đặc biệt `user_availability_slots` chỉ cho phép đọc công khai các dòng có `slot_type = 'FREE_PUBLIC'`.

---

## 3. Hợp đồng API Đích (Target API Contract — Express 5 & Supabase Realtime)

> [!NOTE]
> **Trạng thái hiện tại:** Toàn bộ các route dưới đây **chưa được triển khai** (`backend/src/routes/` và `backend/src/controllers/` đang trống). Khi code, mỗi nhóm sẽ tương ứng với 1 cặp file `routes/<module>.routes.js` và `controllers/<module>.controller.js`.

### 3.1. Nhóm REST API chính (Express 5 — Prefix `/api/v1`)

| Nhóm | Method & Endpoint | Auth | Trạng thái | Mục đích & Ghi chú nghiệp vụ |
|---|---|:---:|:---:|---|
| **Auth** | `POST /api/v1/auth/register` | Public | Chưa làm | Kiểm tra đuôi `@gm.uit.edu.vn`, gọi Supabase Auth gửi OTP email. |
| | `POST /api/v1/auth/verify-otp` | Public | Chưa làm | Xác thực OTP, kích hoạt tài khoản, trả session token. |
| | `POST /api/v1/auth/login` | Public | Chưa làm | Đăng nhập bằng email UIT & mật khẩu qua Supabase Auth. |
| **Lịch rảnh** | `PUT /api/v1/users/me/availability` | Student | Chưa làm | Lưu khung giờ (`FREE_PUBLIC` và `PRIVATE_CLASS`) + điểm hẹn ưu tiên. |
| | `GET /api/v1/users/:id/public-availability` | Public | Chưa làm | **Chỉ trả `slot_type = FREE_PUBLIC`** (chặn lộ TKB cá nhân theo `BR-11`). |
| **Bài đăng** | `GET /api/v1/listings` | Public | Chưa làm | Lọc đa chọn (`courseCode`, `categoryIds[]`, `type`, `priceMin/Max`, `condition`). Sắp xếp ưu tiên Combo khớp đủ (`BR-06`). |
| | `GET /api/v1/listings/:id` | Public | Chưa làm | Chi tiết sản phẩm kèm thông tin người bán & danh sách câu hỏi công khai. |
| | `GET /api/v1/listings/price-suggestion` | Student | Chưa làm | Truy vấn giao dịch `COMPLETED` 90 ngày gần nhất → trả `{ min, median, max, sampleCount }` hoặc `fallback: true` nếu `< 3` (`BR-08`). |
| | `POST /api/v1/listings/upload-url` | Student | Chưa làm | Cấp Signed Upload URL của **Supabase Storage** (validate JPG/PNG/WebP & $\le 5\text{MB}$). |
| | `POST /api/v1/listings` | Student | Chưa làm | Tạo bài đăng (validate động `condition_attributes` theo `template_type`). |
| **Hỏi đáp** | `GET / POST /api/v1/listings/:id/questions` | Public / Student | Chưa làm | Xem & đặt câu hỏi công khai dưới bài đăng. |
| **Nhờ tìm sách** | `POST /api/v1/demands` | Student | Chưa làm | Lưu nhu cầu 1 mã môn + nhiều danh mục. |
| | `GET /api/v1/demands/:id/matches` | Student | Chưa làm | Tính điểm khớp theo 7 trọng số (`0–100%`) + cờ `isTwoWayExchange`. |
| **Giao dịch** | `POST /api/v1/transactions` | Student | Chưa làm | Người mua gửi yêu cầu **Hẹn gặp** (`status = PENDING`). |
| | `PATCH /api/v1/transactions/:id/confirm` | Seller | Chưa làm | **Chốt giao dịch (`IN_PROGRESS`)** qua PostgreSQL RPC Transaction Lock: ẩn bài (cả 2 bài nếu Đổi sách), cập nhật khóa các box chat khác. |
| | `PATCH /api/v1/transactions/:id/reject` | Seller | Chưa làm | Từ chối hẹn gặp (`REJECTED`), giữ bài `AVAILABLE`. |
| | `PATCH /api/v1/transactions/:id/complete-step` | Buyer / Seller | Chưa làm | Ghi nhận `Đã nhận hàng` / `Đã trao hàng`. Đặt `auto_complete_at = NOW() + 48h` (`BR-10`). |
| | `PATCH /api/v1/transactions/:id/cancel` | Buyer / Seller | Chưa làm | Bắt buộc có `cancelReason`, mở bán lại bài (`AVAILABLE`). |
| **Đánh giá & Báo cáo** | `POST /api/v1/transactions/:id/review` | Buyer | Chưa làm | Chỉ hợp lệ khi `status = COMPLETED` và trong vòng 7 ngày (`BR-12`). |
| | `POST /api/v1/reports` | Student | Chưa làm | Gửi báo cáo bài đăng / bùng hẹn cho Admin. |

### 3.2. Nhóm Realtime Channels (Supabase Realtime)
Thay vì tự quản lý Socket.io + Redis Adapter, Frontend đăng ký kênh **Supabase Realtime (Postgres Changes)** trên các bảng:
* `messages` (lọc theo `conversation_id`) → Nhận tin nhắn văn bản / thẻ bài đăng ngay lập tức.
* `transactions` (lọc theo `conversation_id`) → Cập nhật thanh ghim (`PENDING` → `IN_PROGRESS` → `COMPLETED` / `CANCELLED`) không cần F5.
* `listings` (lọc theo `id` đang gắn trong khung chat) → Tự động khóa/mở khóa nút `Hẹn gặp` khi bài chuyển `AVAILABLE` $\leftrightarrow$ `RESERVED` (`BR-09`).

---

## 4. Thiết kế Xử lý 4 Bài toán Kỹ thuật Khó trên Stack Express + Supabase

1. **Chống Race Condition khi 1 Người bán – $N$ Người mua (`BR-09`):**
   * Vì `@supabase/supabase-js` không mở `BEGIN/COMMIT` trực tiếp từ client JS, cần viết **PostgreSQL Stored Function (`confirm_transaction`)** chạy qua `supabase.rpc('confirm_transaction', { p_tx_id, p_seller_id })`.
   * Bên trong function thực thi `SELECT * FROM listings WHERE id = L1 FOR UPDATE`, kiểm tra `status = 'AVAILABLE'`, khóa đồng thời cả `L1` (và `L2` nếu Đổi sách) sang `RESERVED`, cập nhật `T1` sang `IN_PROGRESS`, và đánh dấu tạm khóa các `PENDING` khác trong cùng 1 ACID transaction.
2. **Bảo mật Thời khóa biểu (`BR-11`):**
   * Tách biệt bằng cột `slot_type` (`FREE_PUBLIC` vs `PRIVATE_CLASS`). Endpoint công khai của Express luôn lọc `eq('slot_type', 'FREE_PUBLIC')` **và** bật Supabase RLS chặn đọc `PRIVATE_CLASS` từ mọi user khác chủ sở hữu.
3. **Tự động hoàn tất sau 48h chống treo đơn (`BR-10`):**
   * Khi 1 bên bấm *Đã trao/Đã nhận*, cập nhật `auto_complete_at = NOW() + INTERVAL '48 hours'`.
   * Dùng **`pg_cron` của Supabase** chạy mỗi 15 phút (hoặc cron job nhẹ trên Express) để tự động chuyển các giao dịch `IN_PROGRESS` có `auto_complete_at <= NOW()` sang `COMPLETED` và cập nhật bài đăng sang `SOLD` / `EXCHANGED`.
4. **Bảo mật cơ bản (Security Checklist):**
   * Chỉ lưu `SUPABASE_SERVICE_ROLE_KEY` (hoặc `SUPABASE_KEY` có quyền ghi) ở `backend/.env` (đã có trong `.gitignore`), không bao giờ đẩy lên Frontend.
   * Validate dữ liệu đầu vào ở Express middleware (khuyến nghị cài thêm `zod` và `express-rate-limit` cho OTP, đăng bài, gửi tin nhắn).

---

## 5. Việc cần xử lý ngay để đồng bộ mã nguồn (Immediate Action Items)

1. **Chốt lại luồng trang Frontend:** Xác nhận với nhóm để xóa hoặc thay thế 3 file rỗng `Cart.jsx`, `Checkout.jsx`, `OrderSuccess.jsx` bằng các trang khớp PRD (`Messages.jsx`, `Demands.jsx`, `CreateListing.jsx`).
2. **Dọn dẹp cấu hình cơ bản:**
   * Đổi tên `backend/guide.ms` $\rightarrow$ `backend/guide.md` và bổ sung script `"dev": "node --watch src/server.js"` vào `backend/package.json`.
   * Cài thêm `dotenv` ở `backend` để nạp `backend/.env` trong `src/config/supabase.js`.
   * Xóa file thừa `frontend/src/index.html` (Vite đang dùng `frontend/index.html` ở thư mục gốc của frontend).
3. **Khởi tạo xương sống hệ thống (Vertical Slice đầu tiên):**
   * Tạo file SQL migration theo ERD ở Mục 2 và áp dụng lên Supabase (kiểm tra trước xem Supabase project hiện tại đã có bảng nào chưa).
   * Viết `backend/src/config/supabase.js` và `backend/src/server.js` (kèm endpoint `GET /api/v1/health`).
   * Cấu hình `BrowserRouter` trong `frontend/src/App.jsx` và base URL gọi Backend trong `frontend/src/services/api.js`.

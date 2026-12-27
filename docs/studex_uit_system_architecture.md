# STUDEX UIT — TÀI LIỆU KIẾN TRÚC HỆ THỐNG & THIẾT KẾ KỸ THUẬT (SYSTEM ARCHITECTURE)

> **Phiên bản v2.0 (Cập nhật ngày 27/12/2026):** Đồng bộ hoàn toàn với mã nguồn thực tế trong `uit-study-resources-exchange` (React 19 + Vite 8 + Express 5 + Supabase PostgreSQL + `ai_service`).

---

## 1. Kiến trúc Tổng thể & Tech Stack

### 1.1. Sơ đồ Kiến trúc Hệ thống

```mermaid
flowchart TD
    User["Sinh viên UIT (Desktop / Mobile Browser)"] --> FE["Frontend: React 19 + Vite 8 + React Router 7 (JSX)"]
    FE -->|REST API (frontend/src/services/api.js)| BE["Backend: Node.js 22 + Express 5 (backend/src)"]
    FE -.->|Realtime Chat & Status (Dự tính)| SB_RT["Supabase Realtime"]

    BE -->|@supabase/supabase-js| SB[("Supabase Platform")]
    SB --> PG[("PostgreSQL (Schema + Indexes + RLS + RPC Locks)")]
    SB --> AUTH["Supabase Auth (Email @gm.uit.edu.vn + OTP)"]
    SB --> ST["Supabase Storage (Ảnh bài đăng)"]
    SB --> SB_RT

    BE -.->|HTTP/REST (Phase 2)| AI["AI Service (ai_service/)"]
```

### 1.2. Tech Stack & Trạng thái hiện tại

| Tầng | Công nghệ | Trạng thái trong mã nguồn |
|---|---|---|
| **Frontend** | React `19.2`, Vite `8.3`, React Router DOM `7.18`, CSS thuần (`global.css`) | Đã hoàn thiện toàn bộ màn hình MVP theo Figma (chạy mặc định với dữ liệu mẫu + `localStorage` khi chưa nối Backend/Supabase). |
| **Backend** | Node.js `22+`, Express `5.2`, CORS, `@supabase/supabase-js` | Đã xây dựng khung `server.js`, `config/supabase.js`, `routes/index.js` và 5 controller cốt lõi. |
| **Database** | Supabase PostgreSQL | Đã viết đầy đủ [001_initial_schema.sql](../backend/supabase/migrations/001_initial_schema.sql) và [seed.sql](../backend/supabase/seed.sql) sẵn sàng chạy lên Supabase. |
| **AI Service** | `ai_service/` | Khung thư mục chờ tích hợp mô hình AI ở giai đoạn sau. |

### 1.3. Cấu trúc Mã nguồn Thực tế

```text
uit-study-resources-exchange/
├── frontend/
│   ├── public/                # studex-logo.svg & images/ (uit-campus, studex-mascot, book-*)
│   └── src/
│       ├── context/           # AuthContext.jsx, useAuth.js (trạng thái đăng nhập + global auth overlay)
│       ├── components/        # Navbar, Footer, ProductCard, Composer, ChatWidget, ScheduleBoard,
│       │                      # scheduleUtils, LoginPromptModal, AlertOverlays, ProtectedRoute
│       ├── pages/             # LandingPage, Home, ProductDetail, MyProducts, Profile,
│       │                      # Messages, Notifications, Login, Register, Guide
│       ├── data/              # notificationsData.js (dữ liệu gợi ý 7 trọng số & thông báo)
│       ├── services/api.js    # REST client gọi Backend (có fallback dữ liệu mẫu nhiều người bán)
│       └── styles/global.css  # Design tokens chuẩn Figma (Be Vietnam Pro, Jockey One, Bellota Text)
├── backend/
│   ├── supabase/
│   │   ├── migrations/001_initial_schema.sql
│   │   └── seed.sql
│   └── src/
│       ├── config/supabase.js
│       ├── controllers/       # auth, listings, users, demands, transactions
│       ├── routes/index.js
│       └── server.js
├── ai_service/
└── docs/
```

---

## 2. Thiết kế Cơ sở Dữ liệu (Supabase PostgreSQL ERD)

Toàn bộ schema bên dưới đã được hiện thực hóa trong `backend/supabase/migrations/001_initial_schema.sql` (11 bảng + Indexes + RLS + RPC Locks).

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
        uuid id PK "Tham chiếu auth.users(id)"
        text email UK "Chỉ đuôi @gm.uit.edu.vn"
        text full_name
        text role "STUDENT | ADMIN"
        numeric avg_rating
        int review_count
        text status "ACTIVE | SUSPENDED"
    }

    USER_AVAILABILITY_SLOTS {
        uuid id PK
        uuid user_id FK
        smallint day_of_week "2..8"
        time start_time
        time end_time
        text slot_type "FREE_PUBLIC | PRIVATE_CLASS"
        text preferred_location
    }

    COURSES {
        text code PK
        text name
        text faculty
    }

    CATEGORIES {
        int id PK
        int parent_id FK
        text name
        text template_type "BOOK | PRINTED_DOC | DEVICE"
    }

    LISTINGS {
        uuid id PK
        uuid seller_id FK
        text course_code FK
        text title
        text listing_type "SELL | COMBO | FREE | EXCHANGE"
        int price "0 nếu FREE"
        text status "AVAILABLE | RESERVED | SOLD | EXCHANGED | HIDDEN"
        jsonb condition_attributes
        jsonb images
        text desired_exchange_course FK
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
    }

    DEMANDS {
        uuid id PK
        uuid buyer_id FK
        text course_code FK
        int[] category_ids
        int budget_min
        int budget_max
        jsonb preferences
        text status "ACTIVE | FULFILLED | CLOSED"
    }

    CONVERSATIONS {
        uuid id PK
        uuid user_a_id FK
        uuid user_b_id FK
        timestamptz last_message_at
    }

    MESSAGES {
        uuid id PK
        uuid conversation_id FK
        uuid sender_id FK
        uuid listing_id FK
        text message_type "TEXT | LISTING_CARD | SYSTEM"
        text content
    }

    TRANSACTIONS {
        uuid id PK
        uuid conversation_id FK
        uuid listing_id FK
        uuid exchange_listing_id FK
        uuid buyer_id FK
        uuid seller_id FK
        text status "PENDING | IN_PROGRESS | COMPLETED | CANCELLED | REJECTED"
        timestamptz meetup_time
        text meetup_location
        timestamptz buyer_confirmed_at
        timestamptz seller_confirmed_at
        timestamptz auto_complete_at
        text cancel_reason
    }

    REVIEWS {
        uuid id PK
        uuid transaction_id UK, FK
        uuid reviewer_id FK
        uuid seller_id FK
        smallint rating "1..5"
        text[] tags
        text comment
    }
```

### Indexing, RPC & RLS đã định nghĩa trong Migration
1. **Composite Index** `idx_listings_filter (status, course_code, listing_type, price)` & **GIN Index** trên `listings.condition_attributes`.
2. **Partial Unique Index (`BR-09`):** `uq_active_transaction_per_listing ON transactions (listing_id) WHERE status = 'IN_PROGRESS'`.
3. **PostgreSQL RPC Functions:** `confirm_transaction` (dùng `SELECT ... FOR UPDATE` khóa đồng thời bài chính và bài đổi 2 chiều) và `cancel_transaction` (bắt buộc `cancel_reason`, mở lại bài `AVAILABLE`).
4. **RLS (`BR-11`):** Bảng `user_availability_slots` chỉ cho đọc công khai `slot_type = 'FREE_PUBLIC'`.

---

## 3. Hợp đồng API (Express 5 — Prefix `/api/v1`)

| Nhóm | Method & Endpoint | Trạng thái | Ghi chú nghiệp vụ |
|---|---|---|---|
| **Hệ thống** | `GET /api/v1/health` | Đã có | Kiểm tra server & trạng thái kết nối Supabase. |
| **Auth** | `POST /api/v1/auth/register`, `verify-otp`, `login` | Đã có khung | Validate `@gm.uit.edu.vn` (`BR-01`), gọi Supabase Auth. |
| **Lịch rảnh** | `GET /api/v1/users/:id/public-availability` | Đã có khung | Chỉ trả `slot_type = FREE_PUBLIC` (`BR-11`). |
| | `PUT /api/v1/users/me/availability` | Đã có khung | Lưu lịch rảnh & lịch học cá nhân. |
| **Bài đăng** | `GET / POST /api/v1/listings`, `GET /listings/:id` | Đã có khung | Lọc đa tiêu chí, khóa `price = 0` khi `FREE` (`BR-04`). |
| | `GET /api/v1/listings/price-suggestion` | Đã có khung | Tính min/median/max 90 ngày, `fallback: true` nếu `< 3` mẫu (`BR-08`). |
| | `POST /api/v1/listings/:id/questions` | Đã có khung | Hỏi đáp công khai dưới bài đăng. |
| | `POST /api/v1/listings/upload-url` | Dự tính làm | Cấp Signed Upload URL lên Supabase Storage. |
| **Nhu cầu** | `POST /api/v1/demands`, `GET /demands/:id/matches` | Đã có khung | Lưu nhu cầu & tính điểm khớp 7 trọng số (`BR-07`). |
| **Giao dịch** | `POST /api/v1/transactions` | Đã có khung | Gửi yêu cầu hẹn gặp (`PENDING`). |
| | `PATCH /transactions/:id/confirm`, `cancel` | Đã có khung | Gọi RPC `confirm_transaction` / `cancel_transaction` (`BR-09`). |
| | `PATCH /transactions/:id/reject`, `complete-step` | Dự tính làm | Từ chối hẹn gặp & xác nhận trao/nhận (`BR-10`). |
| **Đánh giá & Admin** | `POST /transactions/:id/review`, `POST /reports`, `/admin/*` | Dự tính làm | Đánh giá 7 ngày (`BR-12`), báo cáo & quản trị. |

---

## 4. Các hạng mục kỹ thuật dự tính hoàn thiện khi nối Supabase thật
1. **Trigger đồng bộ User:** Thêm trigger `on_auth_user_created` tự chèn dòng vào `public.users` khi sinh viên đăng ký qua Supabase Auth.
2. **Auth Middleware & Bảo mật:** Xác thực JWT từ header `Authorization: Bearer <token>` thay vì nhận `userId`/`sellerId` từ body; bổ sung rate-limit và API request logger.
3. **Realtime & Background Job:** Kích hoạt Supabase Realtime trên `messages`, `transactions`, `listings` và cấu hình `pg_cron` xử lý `auto_complete_at <= NOW()` sau 48h (`BR-10`).
4. **Upload ảnh:** Tạo bucket `listing-images` trên Supabase Storage và endpoint cấp Signed Upload URL.

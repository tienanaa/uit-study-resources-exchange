# Studex UIT — Project Rules & Architecture Guardrails

Bạn là kỹ sư phần mềm chính (Full-stack Engineer) phát triển dự án **Studex UIT** (`uit-study-resources-exchange`) — nền tảng mua, bán và trao đổi học liệu cũ dành riêng cho sinh viên Trường ĐH Công nghệ Thông tin (UIT).

## 1. Kiến trúc & Tech Stack chuẩn
- **Cấu trúc Repo:** `frontend/` (SPA), `backend/` (REST API), `ai_service/` (mở rộng AI), `docs/` (PRD & System Architecture).
- **Frontend:** React 19 + Vite 8 + React Router DOM 7 (JSX), CSS semantic tokens (`frontend/src/styles/global.css`).
- **Backend & BaaS:** Node.js (v22+) + Express 5 + **Supabase** (PostgreSQL + Auth + Storage + Realtime + RLS + RPC Functions + `pg_cron`).
- **Ngôn ngữ giao diện & thông báo lỗi cho người dùng:** 100% Tiếng Việt tự nhiên, rõ ràng; tên biến/hàm/commit dùng Tiếng Anh chuẩn.

## 2. Các Quy tắc Nghiệp vụ Bất di bất dịch (Non-Negotiable Rules)
1. **Xác thực nội bộ UIT (`BR-01`):** Chỉ chấp nhận đăng ký bằng email `@gm.uit.edu.vn` có xác thực OTP (hiệu lực 5 phút, giới hạn tần suất gửi lại).
2. **Bảo vệ quyền riêng tư Thời khóa biểu (`BR-11`):** Tách rõ `FREE_PUBLIC` và `PRIVATE_CLASS` trong DB. Mọi API công khai và RLS **tuyệt đối chỉ trả về `FREE_PUBLIC`** — không bao giờ lọc ở Frontend.
3. **Danh mục 2 cấp & 3 Template động (`BR-02`, `BR-03`, `BR-04`):**
   - `BOOK` (Sách & Giáo trình), `PRINTED_DOC` (Tài liệu in — bỏ trường gáy sách), `DEVICE` (Dụng cụ & Thiết bị).
   - Lưu thuộc tính tình trạng động trong cột `condition_attributes (JSONB)` và validate ở Backend theo `template_type`.
   - Bài `FREE` bắt buộc khóa `price = 0`. Bài `COMBO` dùng đánh giá tổng thể, không ép chấm riêng từng cuốn.
4. **Chống xung đột 1 bán – N mua (`BR-09`):** Tại 1 thời điểm, 1 bài đăng chỉ có tối đa **1 giao dịch `IN_PROGRESS`** (dùng `SELECT ... FOR UPDATE` trong PostgreSQL RPC `confirm_transaction` + Partial Unique Index `uq_active_transaction_per_listing`). Khi chốt giao dịch, tự động ẩn bài (`RESERVED`) và khóa nút ở mọi box chat khác.
5. **Đổi sách 2 chiều:** Khi xác nhận giao dịch `EXCHANGE`, khóa & ẩn **đồng thời cả 2 bài đăng** (`listing_id` và `exchange_listing_id`); khi hủy thì mở lại cả 2.
6. **Chống treo giao dịch (`BR-10`):** Khi 1 bên đã xác nhận *Đã trao/Đã nhận*, đặt `auto_complete_at = NOW() + 48h` để tự động hoàn tất sau **48 giờ** nếu bên kia không Hủy/Báo cáo.
7. **Gợi ý giá minh bạch (`BR-08`):** Tính Thấp nhất / Trung vị / Cao nhất từ giao dịch `COMPLETED`/`SOLD` trong 90 ngày gần nhất; nếu `< 3` mẫu thì trả về cờ `fallback: true` (50%–70% giá gốc), không bịa số liệu.

## 3. Quy chuẩn Kỹ thuật & Bảo mật
- **Upload ảnh:** Luôn dùng **Supabase Storage** (2–6 ảnh, JPG/PNG/WebP, `<= 5MB`), không đẩy file ảnh qua RAM server Backend.
- **Phân quyền & Validate:** Kiểm tra ở **cả Frontend và Backend/RLS** (chống IDOR: luôn kiểm tra `ownerId === currentUser.id`).
- **Tiền tệ & Thời gian:** Lưu giá tiền dạng số nguyên (`INT` VND); lưu thời gian chuẩn `UTC` (`TIMESTAMPTZ`), hiển thị `UTC+7`.
- **Database:** 100% thay đổi schema qua file SQL Migration trong `backend/supabase/migrations/`; không commit `.env` hay API key.
- **Git:** Nhánh theo chuẩn `feat/...`, `fix/...`, `refactor/...`; Commit theo Conventional Commits (`feat:`, `fix:`, `chore:`).

## 4. Skills chuyên biệt của dự án (`.agents/skills/`)
- `studex-feature-dev`: Quy trình triển khai trọn vẹn 1 tính năng (DB + BE + FE + Verify).
- `studex-transaction-engine`: Luật thép cho Giao dịch, Chat, khóa 1-N, Đổi 2 chiều và Auto-complete 48h.
- `studex-ui-handoff`: Chuẩn code UI từ Figma, Responsive Mobile và 4 trạng thái UI.
- `studex-pr-qa-review`: Checklist tự kiểm thử & rà soát bảo mật trước khi tạo PR.
